import request from '@/utils/request'
// 分页
export const pageList = (params) => {
  return request({
    url: '/admin/roles/list',
    method: 'get',
    params
  })
}

export const userByRole = (params) => {
  return request({
    url: '/admin/user/pageByRole',
    method: 'get',
    params
  })
}
// 详情
export const getObj = (id) => {
  return request({
    url: '/admin/roles/' + id,
    method: 'get'
  })
}
// 新增
export const addObj = (obj) => {
  return request({
    url: '/admin/roles',
    method: 'post',
    data: obj
  })
}
// 修改
export const putObj = (obj) => {
  return request({
    url: '/admin/roles/' + obj.id,
    method: 'put',
    data: obj
  })
}
// 删除
export const delObj = (ids) => {
  return request({
    url: '/admin/roles/' + ids,
    method: 'delete',
  })
}
// 分配菜单
export const permissionUpd = (roleId, menuIds) => {
  return request({
    url: `/admin/roles/${roleId}/menus`,
    method: 'patch',
    data: {
      menuIds: menuIds
    }
  })
}
// 获取角色所有菜单id
export const fetchRoleTree = (roleId) => {
  return request({
    url: '/admin/menus/role-menu-ids/' + roleId,
    method: 'get'
  })
}

