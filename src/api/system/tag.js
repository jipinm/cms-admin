import request from '@/utils/request'

export function queryTagMemberPage(params) {
    return request({
        url: '/admin/tagMember/page',
        method: 'post',
        params
    }
    )
}
export function tagList(params) {
    return request({
        url: '/admin/tag/getTagList',
        method: 'get',
        params
    }
    )
}
// 详情
export function getTag(tagId) {
    return request({
        url: `/admin/tag/${tagId}`,
        method: 'get',
    }
    )
}
// 添加
export function addTag(data) {
    return request({
        url: '/admin/tag',
        method: 'post',
        data
    })
}
// 删除
export function delTag(params) {
    return request({
        url: `/admin/tag/delete`,
        method: 'get',
        params
    })
}
// 同步标签
export function syncTag() {
    return request({
        url: `/admin/tag/sync`,
        method: 'get',
        timeout: 0
    })
}
// 同步成员
export function syncTagMember() {
    return request({
        url: `/admin/tagMember/sync`,
        method: 'get',
        timeout: 0
    })
}
export function editTag(data) {
    return request({
        url: '/admin/tag/update',
        method: 'post',
        data
    })
}
export function addTagMemeber(data) {
    return request({
        url: '/admin/tagMember',
        method: 'post',
        data
    })
}
export function removeTagMemeber(data) {
    return request({
        url: '/admin/tagMember/removeByMemberIds',
        method: 'post',
        data
    })
}
export function removeAllTagMemeber(tagId) {
    return request({
        url: `/admin/tagMember/removeAll/${tagId}`,
        method: 'get',
    })
}
/* 查询标签下成员和组织数量 */
export function tagMemberCount(params) {
    return request({
        url: `/admin/tagMember/count`,
        method: 'get',
        params
    })
}
export function exportMember(params) {
    return request({
        url: `/admin/tagMember/export`,
        method: 'get',
        params
    })
}
