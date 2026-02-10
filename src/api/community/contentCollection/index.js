import request from '@/utils/request'

// 内容合集列表
export const contentCompList = (data) => {
  return request({
    url: '/community/contentComp/list',
    method: 'POST',
    data
  })
}

// 内容合集删除
export const deleteCollection = (id) => {
  return request({
    url: `/community/contentComp/delete/${id}`,
    method: 'POST'
  })
}

// 内容合集发布/隐藏
export const changeCollection = ({ id, status }) => {
  return request({
    url: `/community/contentComp/status/change/${id}?status=${status}`,
    method: 'POST'
  })
}

// 内容合集创建
export const createCollection = (data) => {
  return request({
    url: `/community/contentComp/add`,
    method: 'POST',
    data
  })
}

// 内容合集编辑
export const editCollection = (data) => {
  return request({
    url: `/community/contentComp/edit`,
    method: 'POST',
    data
  })
}

// 内容合集 详情查询
export const getCollectionDetails = (id) => {
  return request({
    url: `/community/contentComp/detail/${id}`,
    method: 'GET'
  })
}
