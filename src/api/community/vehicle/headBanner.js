import request from '@/utils/request'

// 获取车型
export const queryModel = (params) => {
  return request({
    url: '/midend/mall/spu/queryModel',
    method: 'GET',
    params
  })
}

/* 产品解读 */
// 列表
export const getProductList = (params) => {
  return request({
    url: '/community/interpret/page',
    method: 'GET',
    params
  })
}

// 详情
export const getProductDetail = (params) => {
  return request({
    url: `/community/interpret/${params.id}`,
    method: 'GET'
  })
}

// 新增
export const productAdd = (data) => {
  return request({
    url: '/community/interpret/add',
    method: 'POST',
    data
  })
}

// 产品解读评论列表
export const getCommentData = (params) => {
  return request({
    url: '/community/zoneComment/page',
    method: 'GET',
    params
  })
}

// 删除评论
export const delComment = (params) => {
  return request({
    url: `/community/zoneComment/${params.id}`,
    method: 'DELETE'
  })
}

// 评论点赞
export const commentLike = (data) => {
  return request({
    url: '/community/zoneComment/commentLike',
    method: 'PUT',
    data
  })
}

// 评论新增
export const addComment = (data) => {
  return request({
    url: '/community/zoneComment',
    method: 'POST',
    data
  })
}

// 修改
export const productEdit = (data) => {
  return request({
    url: '/community/interpret/update',
    method: 'PUT',
    data
  })
}

// 删除
export const productDel = (params) => {
  return request({
    url: `/community/interpret/${params.id}`,
    method: 'DELETE'
  })
}

// 启用、禁用
export const productUpdateStatus = (data) => {
  return request({
    url: '/community/interpret/updateStatus',
    method: 'PUT',
    data
  })
}

/* 头部banner */
// 列表
export const getTopBannerList = (params) => {
  return request({
    url: '/midend/community/iCar/space/queryTopBanner',
    method: 'GET',
    params
  })
}

// 新增
export const addTopBanner = (data) => {
  return request({
    url: '/community/iCar/space/addTopBanner',
    method: 'POST',
    data
  })
}

// 修改
export const editTopBanner = (data) => {
  return request({
    url: '/community/iCar/space/editTopBanner',
    method: 'POST',
    data
  })
}
// 删除
export const deleteTopBanner = (data) => {
  return request({
    url: '/community/iCar/space/deleteTopBanner',
    method: 'POST',
    data
  })
}

// 停用
export const disableTopBanner = (data) => {
  return request({
    url: `/community/iCar/space/top/banner/deactivate/${data.id}`,
    method: 'PUT',
    data
  })
}

// 启用
export const enableTopBanner = (data) => {
  return request({
    url: `/community/iCar/space/top/banner/start/${data.id}`,
    method: 'PUT',
    data
  })
}

/* 腰部banner */
// 列表
export const getMiddleBannerList = (params) => {
  return request({
    url: '/community/iCar/space/queryMiddleBanner',
    method: 'GET',
    params
  })
}

// 新增
export const addMiddleBanner = (data) => {
  return request({
    url: '/community/iCar/space/addMiddleBanner',
    method: 'POST',
    data
  })
}

// 修改
export const editMiddleBanner = (data) => {
  return request({
    url: '/community/iCar/space/editMiddleBanner',
    method: 'POST',
    data
  })
}

// 删除
export const deleteMiddleBanner = (data) => {
  return request({
    url: '/community/iCar/space/deleteMiddleBanner',
    method: 'POST',
    data
  })
}

// 启用、禁用
export const middleBannerEditStatus = (data) => {
  return request({
    url: '/community/iCar/space/editStatus',
    method: 'POST',
    data
  })
}

/**************/
/* 动态管理 */
// 动态管理列表

export const getTrendsList = (params) => {
  return request({
    url: '/community/zoneMoment/page',
    method: 'GET',
    params
  })
}

// 动态管理列表
export const zoneMomentAdd = (data) => {
  return request({
    url: '/community/zoneMoment',
    method: 'POST',
    data
  })
}

export const getAllAccount = (params) => {
  return request({
    url: '/community/tidal/posting/account/getAllAccount',
    method: 'get',
    params
  })
}
