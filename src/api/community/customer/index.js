import request from '@/utils/request'

// 会员分页列表
export const userList = (data) => {
  return request({
    url: '/custom/user/user',
    method: 'POST',
    data
  })
}
// 会员详情
export const userDetail = (id) => {
  return request({
    url: `/custom/user/user/${id}`,
    method: 'get'
  })
}
// 会员编辑
export const userEdit = (data) => {
  return request({
    url: '/custom/user/user/update',
    method: 'POST',
    data
  })
}
// 收获地址
export const userAddress = (data) => {
  return request({
    url: '/custom/user/user/address',
    method: 'POST',
    data
  })
}
