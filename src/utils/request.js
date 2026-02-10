import axios from 'axios'
import { Session } from '@/utils/storage'
import { useMessageBox, useMessage } from '@/hooks/message'
// import qs from 'qs'
import other from './other'
// import { paramsFilter } from '@/flow'
import { useThemeConfig } from '@/stores/themeConfig'
import { nonce, getSign } from './requestSign'
import { Modal } from 'ant-design-vue'
import { h } from 'vue'
import { notification } from 'ant-design-vue'
import { useUserInfo } from '@/stores/userInfo'
import router from '@/router'

/**
 * 创建并配置一个 Axios 实例对象
 */
const service = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 1200000,
  withCredentials: true,
  // 全局超时时间
  // paramsSerializer: {
  //   serialize: (params) => {
  //     return qs.stringify(paramsFilter(params), {
  //       arrayFormat: 'repeat'
  //     })
  //   }
  // },
  headers: {
    // VERSION: 'jiangzhuo',
    // VERSION: 'Janice',
    // VERSION: 'chengwenhui',
    // VERSION: 'DEV-WMY',
    // 'TENANT-ID': '1'
    // VERSION:'yuanjixiang'
    // VERSION: 'DD'
    // VERSION: 'a'
  }
})

/**
 * Axios请求拦截器，对请求进行处理
 * 1. 序列化get请求参数
 * 2. 统一增加Authorization和TENANT-ID请求头
 * 3. 自动适配单体、微服务架构不同的URL
 * @param config AxiosRequestConfig对象，包含请求配置信息
 */
service.interceptors.request.use(
  (config) => {
    // 统一增加Authorization请求头, skipToken 跳过增加token
    const token = Session.getToken()
    if (token && !config.headers?.skipToken) {
      // config.headers[CommonHeaderEnum.AUTHORIZATION] = `Bearer ${token}`
    }

    // 统一增加TENANT-ID请求头
    const tenantId = Session.getTenant()
    const tenantCode = Session.getTenantCode()
    if (tenantId) {
      config.headers[CommonHeaderEnum.TENANT_ID] = tenantId
      config.headers[CommonHeaderEnum.TENANT_CODE] = tenantCode
    }

    // 请求报文加密
    if (config.headers[CommonHeaderEnum.ENC_FLAG]) {
      const enc = other.encryption(JSON.stringify(config.data), import.meta.env.VITE_PWD_ENC_KEY)
      config.data = {
        encryption: enc
      }
    }
    // 请求渠道
    config.headers['Cch'] = window.btoa('cchp')
    const storesThemeConfig = useThemeConfig()
    // 国际化请求]
    config.headers['accept-language'] = storesThemeConfig.themeConfig.globalI18n
    // 时区请求
    config.headers['time-zone'] = Intl.DateTimeFormat().resolvedOptions().timeZone
    // 请求类型调用后端本地接口
    // config.headers['VERSION'] = 'A' // 目标版本

    // 自动适配单体和微服务架构不同的URL
    config.url = other.adaptationUrl(config.url)

    // 对外接口添加验签
    let signature = getSign(config.url)
    if (signature) {
      config.headers['signature'] = signature.signature
      config.headers['nonce'] = nonce
      config.headers['timestamp'] = signature.timestamp
      config.headers['url'] = signature.url
    }
    // 处理完毕，返回config对象
    return config
  },
  (error) => {
    // 对请求错误进行处理
    return Promise.reject(error)
  }
)

/**
 * 响应拦截器处理函数
 * @param response 响应结果
 * @returns 如果响应成功，则返回响应的data属性；否则，抛出错误或者执行其他操作
 */
const handleResponse = (response) => {
  if (response.data.code !== 0 || response.data.status === 400 || response.data.status === 500) {
    notification.error({
      message: '接口错误',
      description: response.data.msg
    })

    throw response.data
  } else {
    // 针对密文返回解密
    if (response.data.encryption) {
      const originData = JSON.parse(
        other.decryption(response.data.encryption, import.meta.env.VITE_PWD_ENC_KEY)
      )
      response.data = originData
      return response.data
    }
  }
  return response.data
}

/**
 * 添加 Axios 的响应拦截器，用于全局响应结果处理
 */
service.interceptors.response.use(handleResponse, (error) => {
  const status = Number(error.response?.status) || 200
  if (status === 423) {
    useMessageBox()
      .confirm('该账号已锁定，请点击重新登录')
      .then(() => {
        Session.clear() // 清除浏览器全部临时缓存
        const from = encodeURIComponent(window.location.href)
        if ((import.meta.env.VITE_SSO_SIGNOUT_PROXY_PATH || '').indexOf('?') == -1) {
          // 去SSO登出页
          window.location.href = `${
            import.meta.env.VITE_SSO_SIGNOUT_PROXY_PATH
          }?is_signout=1&back=${from}`
        } else {
          window.location.href = `${
            import.meta.env.VITE_SSO_SIGNOUT_PROXY_PATH
          }&is_signout=1&back=${from}`
        }
      })
  } else if (status === 401) {
    useMessageBox()
      .confirm('令牌状态已过期，请点击重新登录')
      .then(() => {
        useUserInfo().useHasInited = false
        Session.clear() // 清除浏览器全部临时缓存
        router.replace({
          path: '/login'
          // query: {
          //   redirect: router.currentRoute.value.fullPath
          // }
        })
        // window.location.href = '/api/admin/auth/sso'
        // let split = '?'
        // if ((import.meta.env.VITE_SSO_PROXY_PATH || '').indexOf('?') != -1) {
        //   split = '&'
        // }
        // // 去SSO登录页
        // window.location.href = `${import.meta.env.VITE_SSO_PROXY_PATH ?? '/'}${split}client=${
        //   import.meta.env.VITE_SSO_CLIENT
        // }&redirect=${encodeURIComponent(location.href)}`
        return
      })
  } else if (status === 502) {
    useMessage().warning('服务器开小差')
  } else if (error.code == 'ECONNABORTED') {
    Modal.error({
      title: error.name || '通知',
      content: h('div', {}, [
        h('p', `错误信息：${error.message}`),
        h('p', `API接口: ${error.config.url}`)
      ])
    })
    // return
  } else {
    if (
      error.name === 'CanceledError' ||
      error.message === 'canceled' ||
      error.code === 'ERR_CANCELED'
    ) {
      throw error
    }
    useMessage().error(
      error?.response?.data?.msg ?? error?.response?.data?.message ?? '系统错误请联系管理员'
    )
  }
  console.log('error', error)
  return Promise.reject(error?.response?.data)
})

// 常用header
export let CommonHeaderEnum = /*#__PURE__*/ (function (CommonHeaderEnum) {
  CommonHeaderEnum['TENANT_ID'] = 'TENANT-ID'
  CommonHeaderEnum['TENANT_CODE'] = 'TENANT-CODE'
  CommonHeaderEnum['ENC_FLAG'] = 'Enc-Flag'
  CommonHeaderEnum['AUTHORIZATION'] = 'Authorization'
  return CommonHeaderEnum
})({})

// 导出 axios 实例
export default service
