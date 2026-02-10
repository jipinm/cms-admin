import request from '@/utils/request'
import { Session } from '@/utils/storage'

// const baseUrl = '/sys/api/admin'
// 行政区划设置列表
export function getZonePage(data) {
  return request({
    url: '/admin/zone/page',
    method: 'post',
    data
  })
}

//  新增
export function AddZone(data) {
  const tenantId = Session.getTenant()
  data.tenantId = tenantId
  return request({
    url: '/admin/zone/add',
    method: 'post',
    data
  })
}

// 修改
export function updateZone(data) {
  return request({
    url: '/admin/zone/update',
    method: 'post',
    data
  })
}

// 禁 启用
export function deleteZone(id) {
  return request({
    url: '/admin/zone/updateStatus/' + id,
    method: 'GET',
  })
}

//根据大区名获取大区
export function getByName(query) {
  return request({
    url: '/admin/zone/getByName',
    method: 'get',
    params: query
  })
}

//根据大区名称或大区编码获取大区主数据
export function getByNameOrCode(query) {
  return request({
    url: '/admin/zone/getByNameOrCode',
    method: 'get',
    params: query
  })
}


//通过id查询
export function getZoneId(id) {
  return request({
    url: '/admin/zone/' + id,
    method: 'get',
  })
}



