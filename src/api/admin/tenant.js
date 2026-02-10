import request from '@/utils/request'

export function fetchList(query) {
  return request({
    url: '/admin/tenant/list',
    method: 'get',
    params: query
  })
}
export function fetchPage(query) {
  return request({
    url: '/admin/tenant/page',
    method: 'get',
    params: query
  })
}

export function addObj(obj) {
  return request({
    url: '/admin/tenant',
    method: 'post',
    data: obj
  })
}
export function getObj(id) {
  return request({
    url: '/admin/tenant/details/' + id,
    method: 'get'
  })
}
export function getObjDetails(obj) {
  return request({
    url: '/admin/tenant/details',
    method: 'get',
    params: obj
  })
}
export function delObj(ids) {
  return request({
    url: '/admin/tenant',
    method: 'delete',
    data: ids
  })
}
export function putObj(obj) {
  return request({
    url: '/admin/tenant',
    method: 'put',
    data: obj
  })
}
export function validateTenantName(rule, value, isEdit) {
  if (isEdit) {
    return Promise.resolve()
  }
  return getObjDetails({
    name: value
  }).then((response) => {
    const result = response.data
    if (result !== null) {
      return Promise.reject(new Error('租户名称已经存在'))
    } else {
      return Promise.resolve()
    }
  })
}
export function validateTenantCode(rule, value, isEdit) {
  if (isEdit) {
    return Promise.resolve()
  }
  return getObjDetails({
    code: value
  }).then((response) => {
    const result = response.data
    if (result !== null) {
      return Promise.reject(new Error('租户编码已经存在'))
    } else {
      return Promise.resolve()
    }
  })
}
export function treemenu() {
  return request({
    url: '/admin/tenant/tree/menu',
    method: 'get'
  })
}
