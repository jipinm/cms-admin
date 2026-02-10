import axios from 'axios'

// 获取基础URL
const getBaseUrl = () => {
  const env = localStorage.getItem('wish_env') || 'prod'
  return env === 'uat' ? '/stage-api' : '/prod-api'
}

// 获取站点ID
const getCurrentSite = () => {
  return localStorage.getItem('wish_site_id') || '592172026486853'
}

const starWishRequest = axios.create({
  timeout: 30000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    currentsite: getCurrentSite()
  }
})

// 请求拦截器 - 自动添加Authorization header
starWishRequest.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('wish_access_token')
    if (token && !config.headers?.skipToken) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器 - 处理认证错误
starWishRequest.interceptors.response.use(
  (response) => {
    if (response.config.responseType === 'blob') {
      return response.data
    }
    if (response.status === 200 && response.data?.code === 200) {
      return response.data
    } else {
      if (response?.status === 401 || response?.data?.code === 401) {
        // token过期或无效，清除token
        localStorage.removeItem('wish_access_token')
        localStorage.removeItem('wish_authorization')
        // 返回具体的错误信息，让组件处理显示登录表单
        return Promise.resolve({
          code: 401,
          msg: '未登录',
          data: null
        })
      }
      return Promise.reject(response)
    }
  },
  (error) => {
    if (error.response?.status === 401 || error.response?.data?.code === 401) {
      // token过期或无效，清除token
      localStorage.removeItem('wish_access_token')
      localStorage.removeItem('wish_authorization')
      // 返回具体的错误信息，让组件处理显示登录表单
      return Promise.resolve({
        code: 401,
        msg: '未登录',
        data: null
      })
    }
    return Promise.reject(error)
  }
)

/**
 * 获取图形验证码
 * @returns {Promise}
 */
export const getCaptchaImage = () => {
  return starWishRequest({
    url: `${getBaseUrl()}/captchaImage`,
    method: 'get'
  })
}

/**
 * 用户登录
 * @param {Object} data 登录数据 {username, password, code, uuid, currentsite, env}
 * @returns {Promise}
 */
export const login = (data) => {
  return starWishRequest({
    url: `${getBaseUrl()}/login`,
    method: 'post',
    data,
    headers: {
      skipToken: true // 跳过token验证
    }
  })
}

/**
 * 获取心愿单列表（分页）
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export const getWishList = (params = {}) => {
  return starWishRequest({
    url: `${getBaseUrl()}/exeed/star/wish/page?current=${params.current}&size=${params.size}`,
    method: 'post',
    data: params
  })
}

/**
 * 导出心愿单列表
 * @param {Object} params 查询参数 {name, mobile, beginTime, endTime}
 * @returns {Promise}
 */
export const exportWishList = (params = {}) => {
  return starWishRequest({
    url: `${getBaseUrl()}/exeed/star/wish/list?pageNum=1&pageSize=1000`,
    method: 'post',
    data: params,
    responseType: 'blob',
    headers: {
      'cc-export': 1
    }
  })
}
