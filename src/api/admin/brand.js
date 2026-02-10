import request from '@/utils/request'

export function fetchList(query) {
  return request({
    url: '/admin/brand/page',
    method: 'get',
    params: query
  })
}
export function addObj(obj) {
  return request({
    url: '/admin/brand',
    method: 'post',
    data: obj
  })
}
export function getObj(query) {
  return request({
    url: `/admin/brand/${query.id}`,
    method: 'get',
    params: query
  })
}

export function listBrandByQuery(query) {
  return request({
    url: `/admin/brand/listBrandByQuery`,
    method: 'get',
    params: query
  })
}
export function delObjs(ids) {
  return request({
    url: '/admin/brand',
    method: 'delete',
    data: ids
  })
}
export function putObj(obj) {
  return request({
    url: '/admin/brand',
    method: 'put',
    data: obj
  })
}

export function list() {
  return request({
    url: '/admin/brand/list',
    method: 'get'
  })
}

export function validateBrandCode(rule, value, isEdit) {
  if (isEdit) {
    return Promise.resolve()
  }
  return listBrandByQuery({
    code: value
  }).then(({ data }) => {
    if (!data || data.length == 0) {
      return Promise.resolve()
    } else {
      return Promise.reject(new Error('品牌编码已经存在'))
    }
  })
}
