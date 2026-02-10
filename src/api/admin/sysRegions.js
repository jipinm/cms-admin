import request from '@/utils/request'
export function fetchTree(query) {
  return request({
    url: '/admin/sysArea/tree',
    method: 'get',
    params: query
  })
}
export function fetchList(query) {
  return request({
    url: '/admin/regions/page',
    method: 'get',
    params: query
  })
}

export function list() {
  return request({
    url: '/admin/regions/list',
    method: 'get'
  })
}
export function addObj(obj) {
  return request({
    url: '/admin/regions',
    method: 'post',
    data: obj
  })
}
export function getObj(query) {
  return request({
    url: `/admin/regions/${query.id}`,
    method: 'get',
    params: query
  })
}
export function delObjs(ids) {
  return request({
    url: '/admin/sysArea',
    method: 'delete',
    data: ids
  })
}
export function putObj(obj) {
  return request({
    url: '/admin/regions',
    method: 'put',
    data: obj
  })
}
export function validateAdCode(rule, value, callback, isEdit) {
  if (isEdit) {
    return callback()
  }
  getObj({
    adcode: value
  }).then((response) => {
    const result = response.data
    if (result !== null) {
      callback(new Error('编码已经存在'))
    } else {
      callback()
    }
  })
}
