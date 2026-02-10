import request from '@/utils/request'

// 应用管理列表
export const mchAppsList = (params) => {
  return request({
    url: '/operate/mchApps',
    method: 'get',
    params
  })
}

// 应用详情
export const mchAppsDetail = (id) => {
  return request({
    url: '/operate/mchApps/'+ id,
    method: 'get',
  })
}
  
// 新增应用
export const addMchApps = (data) => {
    return request({
      url: '/operate/mchApps',
      method: 'post',
      data
    })
  }
  // 删除应用
export const delMchApps = (id) => {
    return request({
      url: '/operate/mchApps/'+ id,
      method: 'delete',
    })
  }

// 编辑应用
export const editMchApps = (data) => {
    return request({
      url: '/operate/mchApps/'+ data.appId,
      method: 'put',
      data
    })
  }

// 商户支付通道配置列表
export const payPassagesList = (params) => {
    return request({
      url: '/operate/mch/payPassages',
      method: 'get',
      params
    })
  }

  // 服务商、商户支付参数配置
  export const payConfigsList = (params) => {
    return request({
      url: '/operate/mch/payConfigs',
      method: 'get',
      params
    })
  }

  // 请求支付接口定义数据
  export const getAvailablePayInterfaceList = (mchNo, wayCode) => {
    return request({
      url: '/operate/mch/payPassages/availablePayInterface/' + mchNo + '/' + wayCode,
      method: 'GET'
    })
  }

  // 新增商户支付通道配置
export const addPayPassages = (data) => {
    return request({
      url: '/operate/mch/payPassages',
      method: 'post',
      data
    })
  }
  /** 查询支付宝授权地址URL **/
export const queryAlipayIsvsubMchAuthUrl = (mchAppId) => {
    return request({
      url: '/operate/mch/payConfigs/alipayIsvsubMchAuthUrls/' + mchAppId,
      method: 'GET'
    })
  }

  export const getMchPayConfigUnique = (infoId, ifCode) => {
    return request({
      url: '/operate/mch/payConfigs/' + infoId + '/' + ifCode,
      method: 'get'
    })
  }

  // 新增参数配置
export const addPayConfigs = (data) => {
    return request({
      url: '/operate/mch/payConfigs',
      method: 'post',
      data
    })
  }