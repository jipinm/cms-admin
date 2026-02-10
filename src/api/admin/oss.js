import request from '@/utils/request'
export const getTemporary = (query) => {
    return request({
        url: `/admin/sys-file/oss/getSignedUrlByRelativePath`,
        method: 'get',
        params: query
    })
}

export function getTemplate(query) {
    return request({
        url: `/config/importTemplate/bizType/${query}`,
        method: 'get',
    })
}
export function getSDKOptions() {
    return request({
        url: '/admin/sys-file/oss/getStsInfo',
        method: 'get'
    })
}
/* 获取上传日志 */
export function excelUploadLogPage(prex, data) {
    return request({
        url: `${prex}/excelUploadLog/page`,
        method: 'post',
        data
    })
}

export function getFailLog(prex, query) {
    return request({
      url:`${prex}/excelUploadLog/export/${query}`,
      baseURL: baseUrl,
      method: 'get',
      responseType: 'blob'
    })
  }
