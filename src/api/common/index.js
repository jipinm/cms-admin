import request from '@/utils/request'
import requestFile from '@/utils/requestFile.js'
const baseUrl = '/api/admin'

// 文件上传获取桶的信息
export const getBucketInfo = () => {
  return request({
    url: '/sys-file/oss/getStsInfo',
    baseURL: `${baseUrl}`,
    method: 'get'
  })
}

// 文件下载公共方法 针对post请求
export const downloadFile = (url, data, method = 'post') => {
  return requestFile({
    url,
    baseURL: `${baseUrl}`,
    method: method,
    data,
    responseType: 'blob'
  }).then(({ data: blob, headers }) => {
    if (!headers['content-disposition']) return
    const [_, name] = headers['content-disposition']?.split?.('=')
    const downLoadName = decodeURIComponent((name ?? '').replace("utf-8''", ''))
    // 创建一个 DOMString，其中包含一个表示参数中传入的 Blob 对象的 URL
    const blobUrl = URL.createObjectURL(blob)
    // 创建一个a标签元素用于模拟下载，并设置相关属性
    const a = document.createElement('a')
    a.style.display = 'none'
    a.href = blobUrl
    // 设置下载文件的名称
    a.download = downLoadName || 'download.xls'
    // 将a标签添加到文档中
    document.body.appendChild(a)
    // 模拟点击a标签实现下载
    a.click()
    // 释放blobUrl对象
    URL.revokeObjectURL(blobUrl)
  })
}

export const downLoadFileGET = (url, params) => {
  return requestFile({
    url,
    baseURL: `${baseUrl}`,
    method: 'get',
    params,
    responseType: 'blob'
  }).then(({ data: blob, headers }) => {
    const [_, name] = headers['content-disposition']?.split?.('=')
    const downLoadName = decodeURIComponent((name ?? '').replace("utf-8''", ''))
    // 创建一个 DOMString，其中包含一个表示参数中传入的 Blob 对象的 URL
    const blobUrl = URL.createObjectURL(blob)
    // 创建一个a标签元素用于模拟下载，并设置相关属性
    const a = document.createElement('a')
    a.style.display = 'none'
    a.href = blobUrl
    // 设置下载文件的名称
    a.download = downLoadName || 'download.xls'
    // 将a标签添加到文档中
    document.body.appendChild(a)
    // 模拟点击a标签实现下载
    a.click()
    // 释放blobUrl对象
    URL.revokeObjectURL(blobUrl)
  })
}

export const downloadOemFile = (url, data, method = 'post') => {
  return requestFile({
    url,
    baseURL: `/api/warehouse`,
    method: method,
    data,
    responseType: 'blob'
  }).then(({ data: blob, headers }) => {
    if (!headers['content-disposition']) return
    const [_, name] = headers['content-disposition']?.split?.('=')
    const downLoadName = decodeURIComponent((name ?? '').replace("utf-8''", ''))
    // 创建一个 DOMString，其中包含一个表示参数中传入的 Blob 对象的 URL
    const blobUrl = URL.createObjectURL(blob)
    // 创建一个a标签元素用于模拟下载，并设置相关属性
    const a = document.createElement('a')
    a.style.display = 'none'
    a.href = blobUrl
    // 设置下载文件的名称
    a.download = downLoadName || 'download.xls'
    // 将a标签添加到文档中
    document.body.appendChild(a)
    // 模拟点击a标签实现下载
    a.click()
    // 释放blobUrl对象
    URL.revokeObjectURL(blobUrl)
  })
}
