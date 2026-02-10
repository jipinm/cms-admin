export const worker1Str = `const findByValue = (list_ = [], target, matchValueKey = 'value', returnKey = 'label') => {
  const list = list_.value ?? list_
  if (!list || !list.length) return target
  const item = list.find((val) => val[matchValueKey] == target) || null
  return item ? (returnKey ? item[returnKey] : item) : target
}
const decideShowStr = (data, defaultValue) => {
  if (data === 0) return data
  return data ?? defaultValue ?? '-'
}
const getColumnText = (record, column) => {
  // 如果是input，select，date类型，翻译后取其宽度
  // 如果是自定义组件，按以下优先级取text：1. text函数，2.copyFun，3. textContent属性，4. -
  const { text, type, options, format, attrs, copyFun, component } = column
  const value = record[column.dataIndex]
  if (type === 'input') return decideShowStr(value, column.defaultValue)
  if (type === 'text') return decideShowStr(value, column.defaultValue)
  if (type === 'select') return findByValue(options, value)
  // 不需要取得日期的text
  // if (['date', 'rangeDate', 'singleDate'].includes(type)) return value && dayjs(Number(value)).format(format)
  // 由于在worker里面调用不了自定义组件的函数，因此下面的逻辑好像都用不了，一个可能的办法是与主进程通信获取text值，或者在主进程里就算好所有的text值
  if (text) return text.bind(column)(record)
  if (copyFun) return copyFun.bind(column)(record)
  if (attrs && attrs.bind(column)(record)?.textContent)
    return attrs.bind(column)(record)?.textContent
  if (attrs && attrs.bind(column)(record)?.options)
    return findByValue(attrs.bind(column)(record)?.options, value)
  if (component && ['AInputNumber', 'AInput'].includes(component.name)) return value
  if (component && component.name === 'ASwitch') return value
  // if (typeof value === 'string' || typeof value === 'number') return value
  return '-'
}

const textNull = (text) => ['', null, undefined].includes(text)

const matchText = (text, queryText) => text.indexOf(queryText) !== -1

const queryText = (record, query) => {
  if ([null, '', undefined].includes(query.value)) return true
  // text类型时，先getColumnText，注意getColumnText导入方法
  const text = String(getColumnText(record, query.column))
  // 多个精确，单个模糊，和后端保持一致
  if (query.value.length === 1) {
    return matchText(text, query.value[0])
  } else {
    return query.value.some(line => matchText(text, line))
  }
}

const querySelect = (record, query) => {
  // 选中的为空时，返回true
  const selectedOptions = query.value.filter((option) => option.selected)
  if (selectedOptions.length === 0) return true
  return selectedOptions.some((option) => option.value == record[query.column.dataIndex])
}

const queryTime = (record, query) => {
  if (query.value[0] === null) return true
  const currentTime = Number(record[query.column.dataIndex])
  return query.value[0] <= currentTime && currentTime <= query.value[1]
}

const queryNum = (record, query) => {
  const range = [-Infinity, Infinity]
  if (!textNull(query.value[0])) range[0] = Number(query.value[0])
  if (!textNull(query.value[1])) range[1] = Number(query.value[1])
  const curNum = Number(record[query.column.dataIndex])
  return curNum >= range[0] && curNum <= range[1]
}

const applyQuery = (data, query) => {
  return data.filter((record) => {
    if (query.filterType === 'text') return queryText(record, query)
    if (query.filterType === 'select') return querySelect(record, query)
    if (query.filterType === 'time') return queryTime(record, query)
    if (query.filterType === 'number') return queryNum(record, query)
    else return true
  })
}

self.onmessage = function (e) {
  // 划分职责，此文件只计算非闭包筛选条件
  const { data, querys, customeTextKeys } = e.data
  const result = Object.keys(querys)
    .filter((key) => !customeTextKeys.includes(key))
    .map((key) => querys[key])
    .reduce((pre, cur) => applyQuery(pre, cur), data)
  self.postMessage(result)
}`
