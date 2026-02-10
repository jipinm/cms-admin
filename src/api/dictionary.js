import request from '@/utils/request'

// 字典类型相关API
export function getDictionaryTypeList(params) {
  return request({
    url: '/admin/dictionary/type',
    method: 'get',
    params
  })
}

export function getDictionaryTypeDetail(id) {
  return request({
    url: `/admin/dictionary/type/${id}`,
    method: 'get'
  })
}

export function addDictionaryType(data) {
  return request({
    url: '/admin/dictionary/type',
    method: 'post',
    data
  })
}

export function updateDictionaryType(id, data) {
  return request({
    url: `/admin/dictionary/type/${id}`,
    method: 'put',
    data
  })
}

export function deleteDictionaryType(id) {
  return request({
    url: `/admin/dictionary/type/${id}`,
    method: 'delete'
  })
}

// 字典项相关API
export function getDictionaryItemList(params) {
  return request({
    url: '/admin/dictionary/item',
    method: 'get',
    params
  })
}

export function getDictionaryItemDetail(id) {
  return request({
    url: `/admin/dictionary/item/${id}`,
    method: 'get'
  })
}

export function addDictionaryItem(data) {
  return request({
    url: '/admin/dictionary/item',
    method: 'post',
    data
  })
}

export function updateDictionaryItem(id, data) {
  return request({
    url: `/admin/dictionary/item/${id}`,
    method: 'put',
    data
  })
}

export function deleteDictionaryItem(id) {
  return request({
    url: `/admin/dictionary/item/${id}`,
    method: 'delete'
  })
}

// CRM配置相关API
export function getCrmConfigList(params) {
  return request({
    url: '/admin/crm-config',
    method: 'get',
    params
  })
}

export function getCrmConfigDetail(id) {
  return request({
    url: `/admin/crm-config/${id}`,
    method: 'get'
  })
}

export function addCrmConfig(data) {
  return request({
    url: '/admin/crm-config',
    method: 'post',
    data
  })
}

export function updateCrmConfig(id, data) {
  return request({
    url: `/admin/crm-config/${id}`,
    method: 'put',
    data
  })
}

export function deleteCrmConfig(id) {
  return request({
    url: `/admin/crm-config/${id}`,
    method: 'delete'
  })
}

export function getCrmConfigBySiteId(siteId) {
  return request({
    url: `/admin/crm-config/site/${siteId}`,
    method: 'get'
  })
}
