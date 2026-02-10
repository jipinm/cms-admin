import request from '@/utils/request'

export function getVehiclenum(query) {
  return request({
    url: '/admin/dealerOperate/vehiclenum',
    method: 'get',
    params: query
  })
}
export function addObj(obj) {
  return request({
    url: '/gbiz/appConfig/save',
    method: 'post',
    data: obj
  })
}
export const getOldObj = (id) => {
  return request({
    url: '/admin/user/old/details/' + id,
    method: 'get'
  })
}
export function getObj(query) {
  return request({
    url: '/admin/sysArea/details',
    method: 'get',
    params: query
  })
}
export function delObjs(ids) {
  return request({
    url: '/gbiz/appConfig',
    method: 'delete',
    data: ids
  })
}
export function putObj(obj) {
  return request({
    url: '/gbiz/appConfig/update',
    method: 'post',
    data: obj
  })
}
