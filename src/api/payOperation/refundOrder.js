import request from '@/utils/request'

// 退款订单列表
export const refundOrderList = (params) => {
  return request({
    url: '/operate/refundOrder',
    method: 'get',
    params
  })
}

// 退款订单详情
export const refundOrderDetail = (id) => {
  return request({
    url: '/operate/refundOrder/'+ id,
    method: 'get',
  })
}
  
