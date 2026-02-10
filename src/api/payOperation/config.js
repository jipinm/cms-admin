import request from '@/utils/request'

// 获取配置信息
export function getConfigs (parameter) {
    return request.request({
      url: '/operate/sysConfigs/' + parameter,
      method: 'GET'
    })
  }

  // 修改配置信息
  export const editConfig = (path, data) => {
      return request({
        url: '/operate/sysConfigs/'+ path,
        method: 'put',
        data
      })
    }