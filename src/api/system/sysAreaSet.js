import request from '@/utils/request'

// 行政区划设置列表
export function getAreaLevelTree(query) {
  return request({
    url: '/admin/areaLevel/treePage',
    method: 'get',
    params: query
  })
}

//  新增
export function AddAreaLevel(data) {
  data.parentId = data.parentId ? data.parentId : -1
  return request({
    url: '/admin/areaLevel/add',
    method: 'post',
    data
  })
}

// 修改
export function updateAreaLevel(data) {
  return request({
    url: '/admin/areaLevel/update',
    method: 'post',
    data
  })
}

// 删除
export function deleteAreaLevel(query) {
  const id = query.id
  return request({
    url: '/admin/areaLevel/delete/'+id,
    method: 'GET',
    // params: query
  })
}




