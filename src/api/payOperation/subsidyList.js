import request from '@/utils/request'

// 补贴列表
export const subsidyList = (params) => {
  return request({
    url: '/operate/shop/subsidy',
    method: 'get',
    params
  })
}

// 补贴反交易
export const subsidyBack = (data) => {
  return request({
    url: '/operate/shop/subsidy/subsidyBack',
    method: 'post',
    data
  })
}
  