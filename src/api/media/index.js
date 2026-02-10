import request from '@/utils/request'

// 上传媒体文件
export function uploadMedia(data, config = {}) {
  return request({
    url: '/media',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    ...config
  })
}

// 删除媒体文件
export function deleteMedia(ids) {
  return request({
    url: `/media/batch`,
    data: {
      ids
    },
    method: 'delete'
  })
}

// 获取媒体文件列表
export function getMediaList(params) {
  return request({
    url: '/media',
    method: 'get',
    params
  })
}

// 获取媒体文件列表
export function getMimeTypes(params) {
  return request({
    url: '/media/getMimeTypes',
    method: 'get',
    params
  })
}
