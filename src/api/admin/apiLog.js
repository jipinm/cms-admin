import request from '@/utils/request'

// 分页查询API日志列表
export function getApiLogList(data) {
  return request({
    url: '/admin/api-log/list',
    method: 'post',
    data
  })
}

// 根据ID查询API日志详情
export function getApiLogDetail(id) {
  return request({
    url: `/admin/api-log/${id}`,
    method: 'get'
  })
}


// 清理过期日志
export function cleanupApiLogs(data) {
  return request({
    url: '/admin/api-log/cleanup',
    method: 'post',
    data
  })
}

// 批量删除日志
export function deleteApiLogs(data) {
  return request({
    url: '/admin/api-log',
    method: 'delete',
    data
  })
}