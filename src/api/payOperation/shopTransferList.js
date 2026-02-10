import request from '@/utils/request'

// 划付列表
export const transferList = (params) => {
  return request({
    url: '/operate/shop/transfer',
    method: 'get',
    params
  })
}

// 退票重划
export const transferAgain = (id) => {
  return request({
    url: '/operate/shop/transfer/again/'+ id,
    method: 'put',
  })
}
  
// 刷新
export const flushTransfer = (payOrderId) => {
    return request({
      url: '/operate/shop/transfer/flush/' + payOrderId,
      method: 'put'
    })
  }
