import request from '@/utils/request'
export function getLimitLogList(obj) {
  return request({
    url: '/ratelimit-log/list',
    method: 'post',
    data: obj
  })
}
