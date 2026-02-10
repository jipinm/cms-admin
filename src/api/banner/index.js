import request from '@/utils/request'

// 获取banner位置列表
export const getBannerPositionList = (params) => request.get('/admin/banner-positions', { params })

// 添加banner位置
export const addBannerPosition = (params) => request.post('/admin/banner-positions', params)

// 获取banner位置详情
export const getBannerPositionDetail = (id) => request.get(`/admin/banner-positions/${id}`)

// 修改banner位置
export const updateBannerPosition = (id, params) =>
  request.put(`/admin/banner-positions/${id}`, params)

// 删除banner位置
export const deleteBannerPosition = (id) => request.delete(`/admin/banner-positions/${id}`)

// 获取banner列表
export const getBannerList = (params) => request.get('/admin/banners', { params })

// 添加banner
export const addBanner = (params) => request.post('/admin/banners', params)

// 修改banner
export const updateBanner = (id, params) => request.put(`/admin/banners/${id}`, params)

// 获取banner详情
export const getBannerDetail = (id) => request.get(`/admin/banners/${id}`)

// 删除banner
export const deleteBanner = (id) => request.delete(`/admin/banners/${id}`)




//获取隐私政策列表
export const getPrivacyList = (params) => request.get('/admin/privacy-policy', { params })

//创建隐私政策
export const addPrivacy = (params) => request.post('/admin/privacy-policy', params)

//获取最新隐私政策
export const getPrivacyDetail = (params) => request.get('/admin/privacy-policy/current', { params })





//获取法律政策列表
export const getStatuteList = (params) => request.get('/admin/legal-policy', { params })

//创建法律政策
export const addStatute = (params) => request.post('/admin/legal-policy', params)

//获取最新法律政策
export const getStatuteDetail = (params) => request.get('/admin/legal-policy/current', { params })





