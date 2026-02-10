import request from '@/utils/request'

const baseUrl = '/sys/api/admin'
// 行政区划数据列表
export function getChildrenTree(query) {
  return request({
    url: '/admin/sysArea/treePage',
    method: 'get',
    params: query
  })
}

//  新增
export function addSysArea(data) {
  return request({
    url: '/admin/sysArea/add',
    method: 'post',
    data
  })
}

// 修改
export function updateSysArea(data) {
  return request({
    url: '/admin/sysArea/update',
    method: 'post',
    data
  })
}

// 行政区划设置查询
export function getAreaLevelId(query) {
  return request({
    url: '/admin/areaLevel',
    method: 'get',
    params: query
  })
}


