import request from '@/utils/request'

export const pageList = (params) => {
  return request({
    url: '/admin/menu/tree',
    method: 'get',
    params
  })
}
export const getMenusTree = (params) => {
  return request({
    url: '/admin/menus',
    method: 'get',
    params
  })
}

export const info = (id) => {
  return request({
    url: `/admin/menus/${id}`,
    method: 'get'
  })
}
export const save = (data) => {
  return request({
    url: '/admin/menu',
    method: 'post',
    data: data
  })
}
export const putObj = (data) => {
  return request({
    url: '/admin/menus',
    method: 'put',
    data: data
  })
}
export const addObj = (data) => {
  return request({
    url: '/admin/menus',
    method: 'post',
    data: data
  })
}
export const delObj = (id) => {
  return request({
    url: '/admin/menus/' + id,
    method: 'delete'
  })
}

/**
 * 后端控制路由，isRequestRoutes 为 true，则开启后端控制路由
 * @method getAdminMenu 获取后端动态路由菜单(admin)
 */
export function useMenuApi() {
  return {
    getAdminMenu: (params) => {
      return request({
        url: '/admin/menus/user-menus',
        method: 'get',
        params
      })
    }
  }
}
