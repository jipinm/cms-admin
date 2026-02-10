import request from '@/utils/request'

/* 搜索管理 */
// 热词数据
export const getHotwords = (params) => {
  return request({
    url: '/community/hotwords',
    method: 'GET',
    params
  })
}

// 热词配置
export const setHotwords = (data) => {
  return request({
    url: '/community/hotwords',
    method: 'post',
    data
  })
}
