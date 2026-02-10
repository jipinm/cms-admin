import request from '@/utils/request'

export function fetchList(query) {
  return request({
    url: '/admin/post/page',
    method: 'post',
    data: query
  })
}
export const list = (params) => {
  return request({
    url: '/admin/post/list',
    method: '-get',
    params
  })
}
export function enablePost(id) {
  return request({
    url: `/admin//post/enable/${id}`,
    method: 'put',
  })
}
export function disablePost(id) {
  return request({
    url: `/admin//post/disable/${id}`,
    method: 'put',
  })
}
export function addObj(obj) {
  return request({
    url: '/admin/post',
    method: 'post',
    data: obj
  })
}
export function getObj(id) {
  return request({
    url: '/admin/post/details/' + id,
    method: 'get'
  })
}
export function getObjDetails(obj) {
  return request({
    url: '/admin/post/details',
    method: 'get',
    params: obj
  })
}
export function delObj(ids) {
  return request({
    url: '/admin/post',
    method: 'delete',
    data: ids
  })
}
export function putObj(obj) {
  return request({
    url: '/admin/post',
    method: 'put',
    data: obj
  })
}
export function validatePostName(rule, value, isEdit) {
  if (isEdit) {
    return Promise.resolve()
  }
  return new Promise((resolve, reject) => {
    getObjDetails({
      postName: value
    }).then((response) => {
      const result = response.data
      if (result !== null) {
        reject(new Error('岗位名称已经存在'))
      } else {
        resolve()
      }
    })
  })
}
export function validatePostCode(rule, value, isEdit) {
  if (isEdit) {
    return Promise.resolve()
  }
  return new Promise((resolve, reject) => {
    getObjDetails({
      postCode: value
    }).then((response) => {
      const result = response.data
      if (result !== null) {
        reject(new Error('岗位编码已经存在'))
      } else {
        resolve()
      }
    })
  })
}
