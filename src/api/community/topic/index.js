import request from '@/utils/request'

// 话题列表
export const getTopicData = (data) => {
  return request({
    url: '/community/topic/page',
    method: 'post',
    data
  })
}
// 话题详情
export const getTopicDetail = (id) => {
  return request({
    url: `/community/topic/${id}`,
    method: 'GET'
  })
}

// 新增话题
export const saveTopic = (data) => {
  return request({
    url: '/community/topic/add',
    method: 'POST',
    data
  })
}

// 修改话题
export const editTopic = (data) => {
  return request({
    url: '/community/topic/edit',
    method: 'POST',
    data
  })
}

// 热门/取消热门话题
export const updateHotTopic = (data) => {
  return request({
    url: '/community/topic/updateHotFlag',
    method: 'post',
    data
  })
}

// 启用/停用话题
export const updateStatusTopic = (data) => {
  return request({
    url: '/community/topic/updateStatus',
    method: 'post',
    data
  })
}
