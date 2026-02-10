import request from '@/utils/request'
// 动态管理列表
export const getTrendsList = (data) => {
  return request({
    url: '/community/content/page',
    method: 'post',
    data
  })
}
// 动态详情
export const getTrendsDetail = (id) => {
  return request({
    url: `/community/content/${id}`,
    method: 'GET'
  })
}
// 动态上移
export const dMoveUp = (id) => {
  return request({
    url: `/community/content/moveUp/${id}`,
    method: 'POST'
  })
}
// 动态下移
export const dMoveDown = (id) => {
  return request({
    url: `/community/content/moveDown/${id}`,
    method: 'POST'
  })
}
// 置顶
export const moveTop = (id) => {
  return request({
    url: `/community/content/moveTop/${id}`,
    method: 'POST'
  })
}
// 取消置顶
export const cancelTop = (id) => {
  return request({
    url: `/community/content/cancelTop/${id}`,
    method: 'POST'
  })
}
// 加精
export const addQuality = (id) => {
  return request({
    url: `/community/content/addQuality/${id}`,
    method: 'POST'
  })
}
// 取消加精
export const cancelQuality = (id) => {
  return request({
    url: `/community/content/cancelQuality/${id}`,
    method: 'POST'
  })
}

// 设为热门
export const addHotMoment = (id) => {
  return request({
    url: `/community/content/addHot/${id}`,
    method: 'POST'
  })
}
// 取消热门
export const cancelHotMoment = (id) => {
  return request({
    url: `/community/content/cancelHot/${id}`,
    method: 'POST'
  })
}
// 屏蔽
export const momentHideMomentById = (data) => {
  return request({
    url: '/community/content/hide',
    method: 'post',
    data
  })
}
// 批量屏蔽
export const batchHideMoments = (data) => {
  return request({
    url: '/community/content/batchHide',
    method: 'post',
    data
  })
}
// 取消屏蔽
export const cancelHideMomentById = (data) => {
  return request({
    url: '/community/content/cancelHide',
    method: 'post',
    data
  })
}
/***************************************************************************/

// 评论列表
export const getCommentData = (data) => {
  return request({
    url: '/community/comment/page',
    method: 'post',
    data
  })
}

// 评论点赞
export const commentLike = (data) => {
  return request({
    url: '/community/comment/like',
    method: 'post',
    data
  })
}

// 评论上下移动
export const updateCommentSort = (data) => {
  return request({
    url: '/community/comment/updateSort',
    method: 'POST',
    data
  })
}

// 删除评论
export const delComment = (params) => {
  return request({
    url: `/community/comment/${params.id}`,
    method: 'DELETE'
  })
}

// 评论置顶\取消置顶
export const commentTop = (data) => {
  return request({
    url: '/community/comment/moveTop',
    method: 'POST',
    data
  })
}
// 喜欢列表分页
export const likePage = (data) => {
  return request({
    url: '/community/like/page',
    method: 'POST',
    data
  })
}

/***************************************************************************/
