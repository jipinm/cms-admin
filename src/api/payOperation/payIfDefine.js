import request from '@/utils/request'

// 支付接口列表
export const payIfDefinesList = (params) => {
  return request({
    url: '/operate/payIfDefines',
    method: 'get',
    params
  })
}

// 删除支付接口
export const delPayIfDefines = (id) => {
  return request({
    url: '/operate/payIfDefines/'+ id,
    method: 'delete',
  })
}
  
// 支付接口详情
export const payIfDefinesDetail = (id) => {
    return request({
      url: '/operate/payIfDefines/'+ id,
      method: 'get',
    })
  }

  // 新建支付接口
export const addPayIfDefines = (data) => {
    return request({
      url: '/operate/payIfDefines',
      method: 'post',
      data
    })
  }
    // 编辑支付接口
export const editPayIfDefines = (data) => {
    return request({
      url: '/operate/payIfDefines/'+ data.ifCode,
      method: 'put',
      data
    })
  }