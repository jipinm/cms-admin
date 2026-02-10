import request from '@/utils/request'

// 退款订单列表
export const mchNotifyList = (params) => {
  return request({
    url: '/operate/mchNotify',
    method: 'get',
    params
  })
}

// 退款订单详情
export const mchNotifyDetail = (id) => {
  return request({
    url: '/operate/mchNotify/'+ id,
    method: 'get',
  })
}
  
