import request from '@/utils/request'

// 圈子审核驳回原因设置新增
export const addReason = (data) => {
  return request({
    url: '/community/auditDenyReason/add',
    method: 'POST',
    data
  })
}
// 圈子审核驳回原因设置修改
export const editReason = (data) => {
  return request({
    url: '/community/auditDenyReason/edit',
    method: 'post',
    data
  })
}
// 圈子审核驳回原因设置列表
export const reasonPage = (data) => {
  return request({
    url: '/community/auditDenyReason/page',
    method: 'post',
    data
  })
}
// 圈子审核驳回原因设置删除
export const delReason = (data) => {
  return request({
    url: `/community/auditDenyReason/${data}`,
    method: 'DELETE'
  })
}
