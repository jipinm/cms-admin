import request from '@/utils/request'

// 门店列表
export const shopList = (params) => {
  return request({
    url: '/operate/shop',
    method: 'get',
    params
  })
}

// 补贴
export const balanceShop = (id) => {
  return request({
    url: '/operate/shop/balance/'+ id,
    method: 'get',
  })
}
  
// 刷新商户
export const flushShop = () => {
    return request({
      url: '/operate/anon/shop/flushShopMerInfo',
      method: 'POST'
    })
  }
  
// 补贴商户
export const subsidyTo = (data) => {
    return request({
      url: '/operate/shop/subsidy/subsidyTo',
      method: 'POST',
      data
    })
  }