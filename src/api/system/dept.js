import request from '@/utils/request'

/* 返回树形菜单集合 */
export const deptTree = (params) => {
  return request({
    url: '/admin/dept/tree',
    method: 'get',
    params
  })
}
/* 查询全部部门 */
export const deptList = (params) => {
  return request({
    url: '/admin/dept/list',
    method: 'get',
    params
  })
}
/* 返回下一级树组织 */
export const subDeptTree = (id, params) => {
  return request({
    url: `/admin/dept/getChild/${id}`,
    method: 'get',
    params
  })
}

export const addObj = (obj) => {
  return request({
    url: '/admin/dept',
    method: 'post',
    data: obj
  })
}
export const getObj = (id) => {
  return request({
    url: '/admin/dept/' + id,
    method: 'get'
  })
}
export const delObj = (id) => {
  return request({
    url: '/admin/dept/' + id,
    method: 'delete'
  })
}
export const putObj = (obj) => {
  return request({
    url: '/admin/dept',
    method: 'put',
    data: obj
  })
}
/* 查收子级列表 */
export const getDescendantList = (params) => {
  return request({
    url: `/dept/getDescendantList/${params?.deptId}`,
    method: 'get',
    params
  })
}
/* getAllDeptLeader */
export const getLeader = (params) => {
  return request({
    url: `/dept/leader/${params?.deptId}`,
    method: 'get',
    params
  })
}
/* 导出部门 */
export const deptExport = (params) => {
  return request({
    url: '/dept/export',
    method: 'get',
    params
  })
}
/* 导入部门 */
export const deptImport = (params) => {
  return request({
    url: '/dept/import',
    method: 'post',
    params
  })
}
export const syncUser = () => {
  return request({
    url: '/admin/connect/sync/ding/user',
    method: 'post'
  })
}
export const syncDept = () => {
  return request({
    url: '/admin/connect/sync/ding/dept',
    method: 'post'
  })
}
export const syncCpUser = () => {
  return request({
    url: '/admin/connect/sync/cp/user',
    method: 'post'
  })
}
export const syncCpDept = () => {
  return request({
    url: '/admin/connect/sync/cp/dept',
    method: 'post'
  })
}
/* 查询全部部门包含用户 */
export const orgTree = (type, deptId) => {
  return request({
    url: '/admin/dept/org',
    method: 'get',
    params: {
      type: type,
      parentDeptId: deptId
    }
  })
}
/* 模糊搜索用户 */
export const orgTreeSearcheUser = (param) => {
  return request({
    url: '/admin/dept/org/user/search',
    method: 'get',
    params: param
  })
}
