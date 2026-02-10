import request from '@/utils/request'

// 审核分页列表
export const auditRecordPage = (data) => {
  return request({
    url: '/community/auditRecord/page',
    method: 'POST',
    data
  })
}
// 审核通过
export const passAudit = (data) => {
  return request({
    url: '/community/auditRecord/pass',
    method: 'post',
    data
  })
}
// 审核驳回
export const denyAudit = (data) => {
  return request({
    url: '/community/auditRecord/deny',
    method: 'post',
    data
  })
}
// 审核详情
export const auditRecordDetail = (data) => {
  return request({
    url: `/community/auditRecord/${data}`,
    method: 'get'
  })
}
