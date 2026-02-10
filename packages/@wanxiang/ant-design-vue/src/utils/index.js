export const upperCase = (str) =>
  str
    .split('-')
    .map((v) => v[0].toUpperCase() + v.slice(1))
    .join('')

/**
 * 判断是否为空
 * @param val 数据
 */
export const validateNull = (val) => {
  if (typeof val === 'boolean') {
    return false
  }
  if (typeof val === 'number') {
    return false
  }
  if (val instanceof Array) {
    if (val.length === 0) return true
  } else if (val instanceof Object) {
    if (JSON.stringify(val) === '{}') return true
  } else {
    if (val === 'null' || val == null || val === 'undefined' || val === undefined || val === '')
      return true
    return false
  }
  return false
}

export const findByValues = (list = [], target, matchValueKey = 'value', returnKey = 'label') => {
  if (Array.isArray(target)) {
    return target.map((val) => findByValue(list, val, matchValueKey, returnKey)).join('|')
  } else {
    return findByValue(list, target, matchValueKey, returnKey)
  }
}

export const findByValue = (list_ = [], target, matchValueKey = 'value', returnKey = 'label') => {
  const list = list_.value ?? list_
  if (['', null, undefined].includes(target)) return '-'
  if (!list || !list.length) return target
  const item = list.find((val) => val[matchValueKey] == target) || null
  return item ? (returnKey ? item[returnKey] : item) : target
}

export const kebabCase = (str) => {
  return str.replace(/[^el-zA-Z0-9]+/g, '-').toLowerCase()
}
export const pascalCase = (str, sep = '-') => {
  return str
    .toLowerCase()
    .split(sep)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('')
}

/**
 * @description 生成唯一 uuid
 * @return string
 */
export function generateUUID() {
  if (typeof crypto === 'object') {
    if (typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID()
    }
    if (typeof crypto.getRandomValues === 'function' && typeof Uint8Array === 'function') {
      const callback = (c) => {
        const num = Number(c)
        return (num ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (num / 4)))).toString(
          16
        )
      }
      return '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, callback)
    }
  }
  let timestamp = new Date().getTime()
  let performanceNow =
    (typeof performance !== 'undefined' && performance.now && performance.now() * 1000) || 0
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    let random = Math.random() * 16
    if (timestamp > 0) {
      random = (timestamp + random) % 16 | 0
      timestamp = Math.floor(timestamp / 16)
    } else {
      random = (performanceNow + random) % 16 | 0
      performanceNow = Math.floor(performanceNow / 16)
    }
    return (c === 'x' ? random : (random & 0x3) | 0x8).toString(16)
  })
}

/**
 * 打开小窗口
 */
export const openWindow = (url, title, w, h) => {
  // @ts-ignore
  const dualScreenLeft = window.screenLeft !== undefined ? window.screenLeft : screen.left
  // @ts-ignore
  const dualScreenTop = window.screenTop !== undefined ? window.screenTop : screen.top

  const width = window.innerWidth
    ? window.innerWidth
    : document.documentElement.clientWidth
      ? document.documentElement.clientWidth
      : screen.width
  const height = window.innerHeight
    ? window.innerHeight
    : document.documentElement.clientHeight
      ? document.documentElement.clientHeight
      : screen.height

  const left = width / 2 - w / 2 + dualScreenLeft
  const top = height / 2 - h / 2 + dualScreenTop
  return window.open(
    url,
    title,
    'toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=yes, copyhistory=no, width=' +
      w +
      ', height=' +
      h +
      ', top=' +
      top +
      ', left=' +
      left
  )
}

import dayjs from 'dayjs'
const decideShowStr = (data, defaultValue) => {
  if (data === 0) return data
  if (['', null, undefined].includes(data)) return '-'
  return data ?? defaultValue ?? '-'
}
export const getColumnText = (record, column) => {
  // 如果是input，select，date类型，翻译后取其宽度
  // 如果是自定义组件，按以下优先级取text：1. text函数，2.copyFun，3. textContent属性，4. -
  const { text, type, options, format, attrs, copyFun, component } = column
  const value = record[column.dataIndex]
  if (type === 'input') return decideShowStr(value, column.defaultValue)
  if (type === 'text') return decideShowStr(value, column.defaultValue)
  if (type === 'select') return findByValue(options, value)
  if (['date', 'rangeDate', 'singleDate'].includes(type)) return value && dayjs(Number(value)).format(format)
  if (text) return text.bind(column)(record)
  if (copyFun) return copyFun.bind(column)(record)
  if (attrs && attrs.bind(column)(record)?.textContent) return attrs.bind(column)(record)?.textContent
  if (attrs && attrs.bind(column)(record)?.options) return findByValue(attrs.bind(column)(record)?.options, value)
  if (component && ['AInputNumber', 'AInput'].includes(component.name)) return value
  if (component && component.name === 'ASwitch') return value
  // if (typeof value === 'string' || typeof value === 'number') return value
  return '-'
}
