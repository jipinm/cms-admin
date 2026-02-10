import request from '@/utils/request'

// 支付方式列表
export const payWaysList = (params) => {
  return request({
    url: '/operate/payWays',
    method: 'get',
    params
  })
}

// 删除支付方式
export const delPayWays = (id) => {
  return request({
    url: '/operate/payWays/'+ id,
    method: 'delete',
  })
}
  
// 支付方式详情
export const payWaysDetail = (id) => {
    return request({
      url: '/operate/payWays/'+ id,
      method: 'get',
    })
  }

  // 新建支付方式
export const addPayWays = (data) => {
    return request({
      url: '/operate/payWays',
      method: 'post',
      data
    })
  }
    // 编辑支付方式
export const editPayWays = (data) => {
    return request({
      url: '/operate/payWays/'+ data.wayCode,
      method: 'put',
      data
    })
  }