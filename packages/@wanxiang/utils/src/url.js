/*
 * @Date: 2024-07-15 08:33
 * @LastEditTime: 2024-07-15 08:37
 * @FilePath: /wanxiang/packages/utils/src/url.js
 * @Description:
 */

export function getQueryString(url, paraName) {
  const arrObj = url.split('?')
  if (arrObj.length > 1) {
    const arrPara = arrObj[1].split('&')
    let arr
    for (let i = 0; i < arrPara.length; i++) {
      arr = arrPara[i].split('=')
      // eslint-disable-next-line eqeqeq
      if (arr != null && arr[0] == paraName) {
        return arr[1]
      }
    }
    return ''
  } else {
    return ''
  }
}
