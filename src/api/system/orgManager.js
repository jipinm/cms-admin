import request from '@/utils/request'
const baseUrl = '/api/admin'
import requestFile from '@/utils/requestFile.js'
export function queryDeptPage(query) {
  let temp = {
    ...query
  }
  return request({
    url: '/dept/page',
    baseURL: `${baseUrl}`,
    method: 'post',
    data: temp
  })
}
export function queryDeptForTagPage(query) {
  let temp = {
    ...query
  }
  return request({
    url: '/dept/pageByDept',
    baseURL: `${baseUrl}`,
    method: 'post',
    data: temp
  })
}
export function subDeptTree(parentId, params) {
  return request({
    url: `/dept/getChild/${parentId}`,
    baseURL: `${baseUrl}`,
    method: 'get',
    params
  })
}
export function subDeptTree4Wechat(parentId, params) {
  return request({
    url: `/dept/getChild4Wechat/${parentId}`,
    baseURL: `${baseUrl}`,
    method: 'get',
    params
  })
}

export function treeByName(params) {
  return request({
    url: `/dept/treeByName`,
    baseURL: `${baseUrl}`,
    method: 'get',
    params
  })
}

// 获取树形菜单
export function queryTreeList(query) {
  let temp = {
    ...query
  }
  return request({
    url: '/dept/treeByName',
    baseURL: `${baseUrl}`,
    method: 'get',
    params: temp
  })
}
// 添加
export function addDept(data) {
  return request({
    url: '/dept',
    baseURL: `${baseUrl}`,
    method: 'post',
    data
  })
}
// 查询大区的接口
export function queryAreaList(data) {
  if (data.productSequences) {
    data.productSequences = data.productSequences.split(',')
  }
  data.zoneStatus = '1'
  return request({
    url: '/zone/page',
    baseURL: `${baseUrl}`,
    method: 'post',
    data
  })
}
// 查询经销商的接口
export function queryDealerList(data) {
  return request({
    url: '/dealerBaseInfo/page',
    baseURL: `${baseUrl}`,
    method: 'post',
    data
  })
}
// 查询门店接口
export function queryStoreList(data) {
  return request({
    url: '/dealerStore/page',
    baseURL: `${baseUrl}`,
    method: 'post',
    data
  })
}
// 查看组织
export function queryOrgDetail(data) {
  return request({
    url: `/dept/type/detail`,
    baseURL: `${baseUrl}`,
    method: 'post',
    params: data
  })
}
// 删除组织
export function deleteOrg(id) {
  return request({
    url: `/dept/${id}`,
    baseURL: `${baseUrl}`,
    method: 'delete'
  })
}
// 编辑组织
export function editOrg(data) {
  return request({
    url: `/dept`,
    baseURL: `${baseUrl}`,
    method: 'put',
    data
  })
}
// 导出组织部门

export function exportDept(data) {
  return requestFile({
    url: `/dept/export`,
    baseURL: `${baseUrl}`,
    method: 'get',
    params: data,
    responseType: 'blob'
  })
}

//#region 用户管理
// 用户分页查询
export function queryUserList(query) {
  if (!query.deptId) return
  return request({
    url: '/user/pageForDept',
    baseURL: `${baseUrl}`,
    method: 'get',
    params: query
  })
}
// 用户详情
export function queryUserDetail(id) {
  return request({
    url: `/user/details/${id}`,
    baseURL: `${baseUrl}`,
    method: 'get'
  })
}
// 添加用户
export function addUser(data) {
  return request({
    url: '/user',
    baseURL: `${baseUrl}`,
    method: 'post',
    data
  })
}
// 添加用户时 需关联的表
export function queryRoleListPC(query) {
  let temp = {
    ...query
  }

  
  temp.roleChannel = "1"
  return request({
    url: `/role/page`,
    baseURL: `${baseUrl}`,
    method: 'post',
    data: temp
  })
}
export function queryRoleList(query) {
  let temp = {
    ...query
  }

  
  temp.roleChannel = "2"
  return request({
    url: `/role/page`,
    baseURL: `${baseUrl}`,
    method: 'post',
    data: temp
  })
}
// 岗位
export function queryPostList(val) {
  // const data = {...val, businessTypeList:[val.businessType?val.businessType:''],postTypeList:[val.postType?val.postType:'']}
  if (val.businessType) {
    val.businessTypeList = [val.businessType]
  }
  if (val.postType) {
    val.postTypeList = [val.postType]
  }
  val.status = 1
  return request({
    url: '/post/page',
    baseURL: `${baseUrl}`,
    method: 'post',
    data: val
  })
}
// 禁用
// /user/disableAccount/wechatAndPc/{id}
export function disableAccount(id) {
  return request({
    url: `/user/disableUser/${id}`,
    baseURL: `${baseUrl}`,
    method: 'put'
  })
}
// 启用
export function enableAccount(id) {
  return request({
    url: `/user/enableUser/${id}`,
    baseURL: `${baseUrl}`,
    method: 'put'
  })
}
//#endregion

// 文件上传
export function uploadFile(data, query) {
  return request({
    url: '/sys-file/upload?dir=user/idCard&tenantId=100001',
    baseURL: `${baseUrl}`,
    method: 'post',
    data
  })
}
//分页查询获取组织 /dept/page
export function getPageForDept(query) {
  return request({
    url: '/dept/page',
    baseURL: `${baseUrl}`,
    method: 'post',
    data: query
  })
}

//分页查询iam员工
export function getUserIampage(query) {
  let params = query
  delete params.createTime
  return request({
    url: '/user/iam/page',
    baseURL: `${baseUrl}`,
    method: 'get',
    params
  })
}

// 添加兼职岗位
export function addPartTime(data) {
  return request({
    url: '/user/partTimePost',
    baseURL: `${baseUrl}`,
    method: 'post',
    data
  })
}
// 删除兼职岗位
export function deletePartTime(data) {
  return request({
    url: '/user/partTimePost',
    baseURL: `${baseUrl}`,
    method: 'delete',
    params: data
  })
}
//  导出用户
export function exportUser(data) {
  return requestFile({
    url: '/user/export',
    baseURL: `${baseUrl}`,
    method: 'post',
    data,
    responseType: 'blob'
  })
}

// 禁用企微账号
// /user/disableAccount/wechat/{id}
export function disableWechat(id) {
  return request({
    url: `/user/disableAccount/wechat/${id}`,
    baseURL: `${baseUrl}`,
    method: 'put'
  })
}
// 启用企微账号
// /user/enableAccount/wechat/{id}
export function enableWechat(id) {
  return request({
    url: `/user/enableAccount/wechat/${id}`,
    baseURL: `${baseUrl}`,
    method: 'put'
  })
}
// 开通企微账号
// /user/createAccount/wechat/{id}
export function createWechat(id) {
  return request({
    url: `/user/createAccount/wechat/${id}`,
    baseURL: `${baseUrl}`,
    method: 'post'
  })
}
// 开通平台账号
export function createPlatform(id) {
  return request({
    url: `/user/createAccount/pc/${id}`,
    baseURL: `${baseUrl}`,
    method: 'post'
  })
}
// 编辑用户
export function editUser(data) {
  return request({
    url: '/user',
    baseURL: `${baseUrl}`,
    method: 'put',
    data
  })
}

// 查询身份证
export function queryIdCard(data) {
  return request({
    url: '/user/fullIdCard',
    baseURL: `${baseUrl}`,
    method: 'get',
    params: data
  })
}
// 查询组织关联员工是否哟同步至企微的
export function querySyncWechat(data) {
  return request({
    url: '/user/isDeptHasSyncWechatUser',
    baseURL: `${baseUrl}`,
    method: 'get',
    params: data
  })
}
// 查询组织以及下级组织是否同步至企微
// export function querySyncWechatDept(data) {
//   console.log(data);
  
//   return request({
//     url: '/dept/hasSyncWechatDept',
//     baseURL: `${baseUrl}`,
//     method: 'post',
//     data,
//     headers:{
//       // 'Content-Type':'text/plain'
//       'Content-Type':'application/json'
//     }
//   })
// }
export function querySyncWechatDept(data) {
 
  return request({
    url: '/dept/hasSyncWechatDept',
    baseURL: `${baseUrl}`,
    method: 'get',
    params: data,
  })
}
