import request from '@/utils/request'

// const baseUrl = '/sys/api/admin'
// 数据共享配置列表
export function getDataSharing(data) {
  return request({
    url: '/admin/dataSharing/page',
    method: 'post',
    data
  })
}

//  新增
export function AddDataSharing(data) {
  data.channel = data.channel*1
  return request({
    url: '/admin/dataSharing',
    method: 'post',
    data
  })
}

// 修改
export function updateDataSharing(data) {
  return request({
    url: '/admin/dataSharing',
    method: 'put',
    data
  })
}

// 禁用
export function dataSharingCloseStatus(id) {
  return request({
    url: '/admin/dataSharing/closeStatus/' + id,
    method: 'get',
  })
}

// 启用
export function dataSharingOpenStatus(id) {
  return request({
    url: '/admin/dataSharing/openStatus/' + id,
    method: 'get',
  })
}

//用户接口列表
export function getUserPageList(query) {
  //只取主机厂用户得数据
  query.userType = 2
  return request({
    url: '/admin/user/pageForDataSharing',
    method: 'get',
    params: query
  })
}

//组织接口列表
export function getDeptPageList(query) {
  //筛选 普通部门和销售大区
  query.deptTypes = [1,2]
  return request({
    url: '/admin/dept/page',
    method: 'post',
    data: query
  })
}

//组织接口列表
export function getDeptPageListView(query) {
  return request({
    url: '/admin/dept/page',
    method: 'post',
    data: query
  })
}

