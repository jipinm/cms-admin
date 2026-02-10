export const worker2Str = `
const matchText = (text, queryText) => text.indexOf(queryText) !== -1

const queryText = (textRecord, query) => {
  if ([null, '', undefined].includes(query.value)) return true
  const text = String(textRecord[query.column.dataIndex])
  // 多个精确，单个模糊，和后端保持一致
  if (query.value.length === 1) {
    return matchText(text, query.value[0])
  } else {
    return query.value.some(line => matchText(text, line))
  }
}

const applyQuery = (data, query, textData) => {
  return data.filter((record, index) => {
    if (query.filterType === 'text') return queryText(textData[index], query)
    else return true
  })
}

self.onmessage = function (e) {
  // 只计算闭包text筛选条件
  const { data, querys, textData, customeTextKeys } = e.data
  const result = customeTextKeys
    .map((key) => querys[key])
    .reduce((pre, cur) => applyQuery(pre, cur, textData), data)
  self.postMessage(result)
}`
