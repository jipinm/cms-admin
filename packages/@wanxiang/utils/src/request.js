/*
 * @Date: 2024-07-12 15:29
 * @LastEditTime: 2024-07-15 17:28
 * @FilePath: /wanxiang/packages/utils/src/request.js
 * @Description:
 */
import axios from 'axios'

const request = axios.create({
  baseURL: '/api',
  timeout: 30000,
  withCredentials: true,
})

export default request

export { request }

export function downBlobFile({
  url,
  params,
  data,
  query,
  fileName,
  method = 'get',
}) {
  return request({
    url,
    method,
    params,
    data,
    query,
    responseType: 'blob',
  }).then((response) => {
    // 处理返回的文件流
    const blob = response.data

    if (blob && blob.size === 0) {
      ElNotification.error('内容为空，无法下载')
      return
    }

    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    setTimeout(function () {
      URL.revokeObjectURL(blob)
      document.body.removeChild(link)
    }, 0)
  })
}

export const _axios = axios.create()
