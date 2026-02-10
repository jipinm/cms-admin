/*
 * @Date: 2024-06-19 19:36
 * @LastEditTime: 2024-06-19 19:59
 * @FilePath: \core-ui\src\utils\requestSign.js
 * @Description:
 */
import * as CryptoJS from 'crypto-js'
//对外接口
const urlList = ['/tenant/list']

export const nonce = 'chery_legend_h5'

//const timestamp = Date.now()
const salt = '5c7af05e6fbf562842ef483ee96e06a0'

export function getSign(url) {
  let signature = null
  let urlRes = urlList.filter((item) => url.indexOf(item) > -1)
  if (urlRes.length > 0) {
    let timestamp = Date.now()
    signature = CryptoJS.MD5(`${salt}${nonce}${urlRes[0]}${timestamp}`)
    return { signature: signature, timestamp: timestamp, url: urlRes[0] }
  }
  return signature
}
