import request from '@/utils/request'

//内容列表
export const getContentList = (params) => request.post('/community/content/page', params)

//置顶
// export const getmoveTop = (id) => request.post(`/community/content/moveTop/${id}`)

//屏蔽
export const gethide = (params) => request.post(`/community/content/hide`, params)

// 取消屏蔽
export const cancelHide = (params) => request.post(`/community/content/cancelHide`, params)

//热门
// export const getaddHot = (id) => request.post(`/community/content/addHot/${id}`)

//加精
export const getaddQuality = (id) => request.post(`/community/content/addQuality/${id}`)

//取消加精
export const getcancelQuality = (id) => request.post(`/community/content/cancelQuality/${id}`)

//评论列表
export const getCommentList = (params) => request.post('/community/comment/page', params)
//评论数据置顶/取消置顶
export const getCommentmoveTop = (params) => request.post(`/community/comment/moveTop`, params)
//评论数据隐藏/取消隐藏
export const getCommenthide = (params) => request.post(`/community/comment/hide`, params)
