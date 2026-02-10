// 获取图片地址
export const useImageUrl = (file) => {
  return new URL(`../../public/${file}`, import.meta.url).href;
}

// 将对象的元素转变成string类型
export const numberToString = (obj, keys) => {
  keys.map(key => {
    obj[key] = obj[key] ? String(obj[key]) : undefined
  })
}

// 删除当前路由
export const closeCurrentRoute = (routeName) => {
  document.querySelector('.route-tags .ant-tabs .ant-tabs-tab-active button').click()
}

// 设置缩略图
export const setThumbnail = (url, width = 200, height = null) => {
  // 如果 url 为空，直接返回空字符串
  if (!url) {
    return '';
  }
  // 设置前缀
  const prefix = url.includes('?') ? '&x-image-process=image/resize' : '?x-image-process=image/resize';

  // 返回url
  let newUrl = url + prefix;
  // 拼接宽度和高度
  if (width) {
    newUrl += ',w_' + width;
  }
  if (height) {
    newUrl += ',h_' + height;
  }
  // 添加 limit_0 [是否在目标缩略图比原图大时进行限制放大。取值为0或1，默认值为1。]
  newUrl += ',limit_0';

  return newUrl;
};

/* 千分位格式化 */
export const formatNumber = (number) => {
  if (!number) {
    number = 0
  }
  const m = `${number}`
  return m.replace(new RegExp(`(?!^)(?=(\\d{3})+${m.includes('.') ? '\\.' : '$'})`, 'g'), ',')
}
/* 文本复制 */
export const copyText = (text) => {
  if (navigator) {
    navigator.clipboard.writeText(text)
  } else {
    const textarea = document.createElement('textarea')
    textarea.value = text
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
  }
}