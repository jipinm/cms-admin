import request from '@/utils/request'
//大数据
export function bigDataDashboardToken(params) {
    return request({
        url: '/admin/fanruan/getSsoToken/bigData',
        method: 'get',
        params
    })
}
//营销看板
export function marketingDashboardToken(params) {
    return request({
        url: '/admin/fanruan/getSsoToken/marketingDashboard',
        method: 'get',
        params
    })
}
//盈利分析
export function profitAnalysisToken(params) {
    return request({
        url: '/admin/fanruan/getSsoToken/profitAnalysis',
        method: 'get',
        params
    })
}
//人员备案
export function joinPersonRegisteredToken(params) {
    return request({
        url: '/admin/fanruan/getSsoToken/joinPersonRegistered',
        method: 'get',
        params
    })
}
//店面建设
export function storeConstructionToken(params) {
    return request({
        url: '/admin/fanruan/getSsoToken/storeConstruction',
        method: 'get',
        params
    })
}
//设备工具
export function joinDeviceToolToken(params) {
    return request({
        url: '/admin/fanruan/getSsoToken/joinDeviceTool',
        method: 'get',
        params
    })
}
//报批封面
export function joinCoverToken(params) {
    return request({
        url: '/admin/fanruan/getSsoToken/joinCover',
        method: 'get',
        params
    })
}
//整改单下发
export function joinRectifyToken(params) {
    return request({
      url: '/admin/fanruan/getSsoToken/joinRectify',
      method: 'get',
      params
    })
  }