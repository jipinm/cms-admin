import request from '@/utils/request'

// 配置后台分页列表
export const getConfigurationList = (data) => {
  return request({
    url: '/config/config/page',
    method: 'POST',
    data
  })
}
// 配置后台新增
export const addConfiguration = (data) => {
  return request({
    url: '/config/config/add',
    method: 'POST',
    data
  })
}
//配置后台数据修改
export const editConfiguration = (data) => {
  return request({
    url: '/config/config/edit',
    method: 'POST',
    data
  })
}
//数据详情
export const getConfigurationDetail = (id) => {
  return request({
    url: `/config/config/byId/${id}`,
    method: 'get'
  })
}
//启用
export const enableConfiguration = (id) => {
  return request({
    url: `/config/config/enable/${id}`,
    method: 'POST'
  })
}
//禁用
export const disableConfiguration = (id) => {
  return request({
    url: `/config/config/disable/${id}`,
    method: 'POST'
  })
}
//删除 /config/delete/{id}
export const deleteConfiguration = (id) => {
  return request({
    url: `/config/config/delete/${id}`,
    method: 'delete'
  })
}

//升版（复制）
export const copyConfiguration = (id) => {
  return request({
    url: `/config/config/copy/${id}`,
    method: 'POST'
  })
}
//配置后台所属模块下拉列表
export const getByParentId = (parentId) => {
  return request({
    url: `/common/appSystem/getByParentId/${parentId}`,
    method: 'get'
  })
}
