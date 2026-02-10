import request from '@/utils/request'

//公共后台列表
export const getAppSystempage = (params) => request.post('/common/appSystem/page', params)

//公共后台详情
export const getAppSystembyId = (id) => request.get(`/common/appSystem/byId/${id}`)

//新增列表
export const getAppSystemadd = (params) => request.post('/common/appSystem/add', params)

//修改列表
export const getAppSystemedit = (params) => request.post('/common/appSystem/edit', params)

//启用
export const getAppSystemenable = (id) => request.post(`/common/appSystem/enable/${id}`)

//禁用
export const getAppSystemdisable = (id) => request.post(`/common/appSystem/disable/${id}`)

//删除
export const getAppSystemdelete = (id) => request.delete(`/common/appSystem/delete/${id}`)

//查询
export const getAppSystemgetByParentId = (parentId) =>
  request.get(`/common/appSystem/getByParentId/${parentId}`)

//所有数据
export const getAppSystemgetAll = () => request.get(`/common/appSystem/getAll`)
