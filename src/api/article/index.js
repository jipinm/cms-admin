import request from '@/utils/request'

// 获取文章分类列表
export const getArticleCategoryList = (params) => request.get('/admin/categories', { params })

// 添加文章分类
export const addArticleCategory = (params) => request.post('/admin/categories', params)

// 获取文章分类详情
export const getArticleCategoryDetail = (id) => request.get(`/admin/categories/${id}`)

// 修改文章分类
export const updateArticleCategory = (id, params) =>
  request.patch(`/admin/categories/${id}`, params)

// 删除文章分类
export const deleteArticleCategory = (id) => request.delete(`/admin/categories/${id}`)

// 获取文章列表
export const getArticleList = (params) => request.post('/admin/articles/list', params)

// 添加文章
export const addArticle = (params) => request.post('/admin/articles', params)

// 修改文章
export const updateArticle = (id, params) => request.put(`/admin/articles/${id}`, params)

// 获取文章详情
export const getArticleDetail = (id) => request.get(`/admin/articles/${id}`)

// 删除文章
export const deleteArticle = (id) => request.delete(`/admin/articles/${id}`)

// 获取标签列表
export function getTagList(params) {
  return request({
    url: '/admin/tags',
    method: 'get',
    params
  })
}

// 创建标签
export function addTag(data) {
  return request({
    url: '/admin/tags',
    method: 'post',
    data
  })
}

// 更新标签
export function updateTag(id, data) {
  return request({
    url: `/admin/tags/${id}`,
    method: 'patch',
    data
  })
}

// 删除标签
export function deleteTag(id) {
  return request({
    url: `/admin/tags/${id}`,
    method: 'delete'
  })
}
