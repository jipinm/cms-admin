import request from '@/utils/request'

// 获取所有站点列表
export const listSites = (params) => {
  return request({
    url: '/admin/sites',
    method: 'get',
    params
  })
}

// 创建站点
export const addSite = (siteInfo) => {
  return request({
    url: '/admin/sites',
    method: 'post',
    data: siteInfo
  })
}

// 获取当前用户能管理的站点列表
export const getCurrentUserSites = (params) => {
  return request({
    url: '/admin/sites/current-user-sites',
    method: 'get',
    params
  })
}

// 获取站点详情
export const getSiteDetails = (id) => {
  return request({
    url: `/admin/sites/${id}`,
    method: 'get'
  })
}

// 更新站点
export const updateSite = (id, siteInfo) => {
  return request({
    url: `/admin/sites/${id}`,
    method: 'put',
    data: siteInfo
  })
}

// 删除站点
export const deleteSite = (id) => {
  return request({
    url: `/admin/sites/${id}`,
    method: 'delete'
  })
}

// 获取所有启用的站点列表
export const getEnabledSites = () => {
  return request({
    url: '/admin/sites/enabled/list',
    method: 'get'
  })
}
