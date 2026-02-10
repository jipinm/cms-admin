import request from '@/utils/request'
export const getDicts = (query) => {
  return request({
    url: '/common/dict/item/code',
    method: 'get',
    params: query
  })
}
// 字典类型分页
export function fetchList(query) {
  return request({
    url: '/common/dict/page',
    method: 'get',
    params: query
  })
}
// 新增字典类型
export function addObj(obj) {
  return request({
    url: '/common/dict/add',
    method: 'post',
    data: obj
  })
}
// 字典类型详情

export function getObj(id) {
  return request({
    url: `/common/dict/${id}`,
    method: 'get'
  })
}
// 删除字典类型

export function delObj(id) {
  return request({
    url: `/common/dict/${id}`,
    method: 'delete'
  })
}
// 修改字典类型

export function putObj(obj) {
  return request({
    url: '/common/dict/edit',
    method: 'post',
    data: obj
  })
}

// 升级版本
export function upgradeObj(obj) {
  return request({
    url: `/common/dict/upgrade/${obj.id}`,
    method: 'post'
  })
}
// 状态切换
export function switchStatus(obj) {
  return request({
    url: '/common/dict/switchStatus',
    method: 'post',
    data: obj
  })
}

// 批量删除
export function batchDelete(obj) {
  return request({
    url: '/common/dict/batchDelete',
    method: 'post',
    data: obj
  })
}

// 批量修改状态
export function batchSwitchStatus(obj) {
  return request({
    url: '/common/dict/batchSwitchStatus',
    method: 'post',
    data: obj
  })
}
// 批量升级版本
export function batchUpgrade(obj) {
  return request({
    url: '/common/dict/batchUpgrade',
    method: 'post',
    data: obj
  })
}
// 字典项列表
export function fetchItemList(query) {
  return request({
    url: '/common/dict/item/page',
    method: 'get',
    params: query
  })
}
// 新增
export function addItemObj(obj) {
  return request({
    url: '/common/dict/item/add',
    method: 'post',
    data: obj
  })
}
// 详情
export function getItemObj(id) {
  return request({
    url: `/common/dict/item/${id}`,
    method: 'get'
  })
}
export function getItemDetails(obj) {
  return request({
    url: '/common/dictionary/item/detail',
    method: 'get',
    params: obj
  })
}
// 删除
export function delItemObj(id) {
  return request({
    url: `/common/dict/item/${id}`,
    method: 'delete'
  })
}
// 编辑
export function putItemObj(obj) {
  return request({
    url: '/common/dict/item/edit',
    method: 'post',
    data: obj
  })
}
// 多语言获取字典项
export function getLanguage(id) {
  return request({
    url: `/common/dict/language/${id}`,
    method: 'get'
  })
}

// 保存多语言
export function saveLanguage(obj) {
  return request({
    url: '/common/dict/language/save',
    method: 'post',
    data: obj
  })
}
// 查询公共后台数据
export function getAppSystemData(id) {
  return request({
    url: `/common/appSystem/getByParentId/${id}`,
    method: 'get'
  })
}
// 根据code查询子集
export function getChildrenByCode(id) {
  return request({
    url: `/common/appSystem/getChildrenByCode/${id}`,
    method: 'get'
  })
}
// 批量删除
export function itemBatchDelete(obj) {
  return request({
    url: '/common/dict/item/batchDelete',
    method: 'post',
    data: obj
  })
}
