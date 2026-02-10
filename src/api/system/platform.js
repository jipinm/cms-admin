// 系统管理--平台管理
import request from '@/utils/request'
const baseUrl ='/api/admin'


export const getUserById = (id) => {
  return request({
    url: `/admin/users/${id}`,
    method: 'get',
  })
}

// 导出平台管理的接口
// 分页查询
export function queryUserList(query) {
  let params = query
  delete params.createTime
    return request({
      url: '/users',
      baseURL: `${baseUrl}`,
      method: 'get',
      params
    })
  }

  // 启用/禁用
  export function userChangeStatus(data) {
    return request({
      url: `/users/change-status`,
      baseURL: `${baseUrl}`,
      method: 'post',
      data
    })
  }
// 重置密码
export function resetAccountPassword(data) {
  return request({
    url: `/users/batch-reset-password`,
    baseURL: `${baseUrl}`,
    method: 'post',
    data
  })
}
// 删除用户
export const delObj = (ids) => {
  return request({
    url: '/admin/users/' + ids,
    method: 'delete',
  })
}
// 新增
export const addObj = (obj) => {
  return request({
    url: '/admin/users',
    method: 'post',
    data: obj
  })
}
// 修改
export const putObj = (obj) => {
  return request({
    url: '/admin/users/' + obj.id,
    method: 'put',
    data: obj
  })
}
