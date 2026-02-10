import request from '@/utils/request'

// 支付订单列表
export const payOrderList = (params) => {
  return request({
    url: '/operate/payOrder',
    method: 'get',
    params
  })
}
// 支付方式查询
export const payWaysList = (params) => {
  return request({
    url: '/operate/payWays',
    method: 'get',
    params
  })
}

// 支付订单详情
export const payOrderDetail = (id) => {
  return request({
    url: '/operate/payOrder/'+ id,
    method: 'get',
  })
}
// 退款
export const payOrderRefund = (payOrderId, refundAmount, refundReason) => {
    return request.request({
      url: '/operate/payOrder/refunds/' + payOrderId,
      method: 'POST',
      data: { refundAmount, refundReason }
    })
  }
  
