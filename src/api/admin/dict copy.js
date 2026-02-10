import request from '@/utils/request'
export const getDicts = (type) => {
  return request({
    url: `/admin/dict/type/${type}`,
    method: 'get'
  })
}
export function fetchList(query) {
  return request({
    url: '/admin/dictionary/type',
    method: 'get',
    params: query
  })
}

export function addObj(obj) {
  return request({
    url: '/admin/dictionary/type',
    method: 'post',
    data: obj
  })
}
export function getObj(id) {
  return request({
    url: `/admin/dictionary/type/${id}`,
    method: 'get'
  })
}
export function delObj(id) {
  return request({
    url: `/admin/dictionary/type/${id}`,
    method: 'delete'
  })
}
export function putObj(obj) {
  return request({
    url: `/admin/dictionary/type/${obj.id}`,
    method: 'put',
    data: obj
  })
}
export function fetchItemList(query) {
  return request({
    url: '/admin/dictionary/item',
    method: 'get',
    params: query
  })
}
export function addItemObj(obj) {
  return request({
    url: '/admin/dictionary/item',
    method: 'post',
    data: obj
  })
}
export function getItemObj(id) {
  return request({
    url: `/admin/dictionary/item/${id}`,
    method: 'get'
  })
}
export function getItemDetails(obj) {
  return request({
    url: '/admin/dictionary/item/detail',
    method: 'get',
    params: obj
  })
}
export function delItemObj(id) {
  return request({
    url: `/admin/dictionary/item/${id}`,
    method: 'delete'
  })
}
export function putItemObj(obj) {
  return request({
    url: `/admin/dictionary/item/${obj.id}`,
    method: 'put',
    data: obj
  })
}

export function validateDictItemLabel({ rule, label, itemValue, callback, id, isEdit, errMsg }) {
  if (isEdit) {
    return Promise.resolve()
  }
  getItemDetails({
    dictId: id,
    label: label,
    value: itemValue
  }).then((response) => {
    console.log(response, 'response')

    const result = response.data
    if (result !== null) {
      callback(new Error(errMsg))
    } else {
      callback()
    }
  })
}
