export function formatLink (data) {
  if (!data) return
  let _text = data
  // 使用正则表达式查找带有'info_news?'且没有data-type和data-id的a标签
  const pattern =
    /<a (?![^>]*\bdata-type\b)(?![^>]*\bdata-id\b)[^>]*href="info_news\?[^"]*"[^>]*>.*?<\/a>/g

  // 查找所有匹配的a标签
  const matches = _text.match(pattern)
  matches && matches.forEach((match) => {
    // 提取 type 和 id
    const hrefMatch = match.match(/href="info_news\?type=([^&"]+)&id=([^&"]+)/)
    if (hrefMatch) {
      const dataType = hrefMatch[1]
      const dataId = hrefMatch[2]
      // 设置新的 a 标签
      const newMatch = match.replace('<a ', `<a data-type="${dataType}" data-id="${dataId}" `)
      // 更新 HTML 字符串
      _text = _text.replace(match, newMatch)
    }
  })
  return _text
}
