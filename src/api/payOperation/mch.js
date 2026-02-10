import request from '@/utils/request'

// 商户管理列表
export const mchInfoList = (params) => {
  return request({
    url: '/operate/mchInfo',
    method: 'get',
    params
  })
}

// 商户详情
export const mchInfoDetail = (id) => {
  return request({
    url: '/operate/mchInfo/'+ id,
    method: 'get',
  })
}
  
// 新增商户
export const addMchInfo = (data) => {
    return request({
      url: '/operate/mchInfo',
      method: 'post',
      data
    })
  }
  // 删除商户
export const delMchInfo = (id) => {
    return request({
      url: '/operate/mchInfo/'+ id,
      method: 'delete',
    })
  }

// 编辑商户
export const editMchInfo = (data) => {
    return request({
      url: '/operate/mchInfo/'+ data.mchNo,
      method: 'put',
      data
    })
  }
// 服务商下拉选择列表  
export const isvInfoList = (params) => {
    return request({
      url: '/operate/isvInfo',
      method: 'get',
      params
    })
  }