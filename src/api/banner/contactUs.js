import request from '@/utils/request'
import requestFile from '@/utils/requestFile'

// 联系我们列表
export const contactUsList = (params) => {
  return request({
    url: '/admin/contact-us',
    method: 'get',
    params
  })
}

// 联系我们详情
export const contactUsDetail = (id) => {
  return request({
    url: `/admin/contact-us/${id}`,
    method: 'get'
  })
}

// 删除
export const delContactUs = (id) => {
  return request({
    url: `/admin/contact-us/${id}`,
    method: 'delete'
  })
}

// 导出联系我们列表
export const exportContactUs = (params) => {
  return requestFile({
    url: '/admin/contact-us/export/excel',
    method: 'get',
    params,
    responseType: 'blob'
  })
}
