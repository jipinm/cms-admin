/* 登录功能独立于经销商平台，实际属于SSO */
import request from '@/utils/request'
import { Session } from '@/utils/storage'
import { validateNull } from '@/utils/validate'
import { useUserInfo } from '@/stores/userInfo'
import other from '@/utils/other'
import CryptoJS from 'crypto-js'


/**
 * https://www.ietf.org/rfc/rfc6749.txt
 * OAuth 协议 4.3.1 要求格式为 form 而不是 JSON 注意！
 */
const FORM_CONTENT_TYPE = 'application/x-www-form-urlencoded'

// 登录方式
export let LoginTypeEnum = /*#__PURE__*/ (function (LoginTypeEnum) {
  LoginTypeEnum[(LoginTypeEnum['PASSWORD'] = 0)] = 'PASSWORD'
  LoginTypeEnum[(LoginTypeEnum['MOBILE'] = 1)] = 'MOBILE'
  LoginTypeEnum[(LoginTypeEnum['REGISTER'] = 2)] = 'REGISTER'
  LoginTypeEnum[(LoginTypeEnum['WECOM'] = 3)] = 'WECOM'
  return LoginTypeEnum
})({})
/**
 * 登录
 * @param data
 */
export const login = (data) => {
  const basicAuth = 'Basic ' + window.btoa(import.meta.env.VITE_OAUTH2_PASSWORD_CLIENT)
  Session.set('basicAuth', basicAuth)
  // 密码加密
  // const encPassword = other.encryption(data.password, import.meta.env.VITE_PWD_ENC_KEY)
  // 生成随机密钥
  const key = CryptoJS.lib.WordArray.random(16).toString(CryptoJS.enc.Hex) // 16字节的密钥
  // 加密密码
  const encryptedPassword = CryptoJS.AES.encrypt(data.password, key).toString()
  const { username, randomStr, code } = data
  const grant_type = 'password'
  const scope = 'server'
  return request({
    url: '/admin/auth/login',
    method: 'post',
    // params: {
    //   username,
    //   randomStr,
    //   code,
    //   grant_type,
    //   scope
    // },
    data: {
      username,
      key,
      encryptedPassword
    },
    headers: {
      skipToken: true,
      Authorization: basicAuth,
      'Content-Type': FORM_CONTENT_TYPE
    }
  })
}
export const loginByTicket = (data) => {
  const basicAuth = 'Basic ' + window.btoa(import.meta.env.VITE_OAUTH2_PASSWORD_CLIENT)
  Session.set('basicAuth', basicAuth)
  const { ticket } = data
  const grant_type = 'AUTH_CODE'
  const randomStr = 'blockPuzzle'
  const scope = 'server'
  return request({
    url: '/auth/oauth2/token',
    method: 'post',
    data,
    headers: {
      skipToken: true,
      Authorization: basicAuth,
      'Content-Type': FORM_CONTENT_TYPE
    }
  })
}
export const loginByMobile = (mobile, code) => {
  const grant_type = 'mobile'
  const scope = 'server'
  const basicAuth = 'Basic ' + window.btoa(import.meta.env.VITE_OAUTH2_MOBILE_CLIENT)
  Session.set('basicAuth', basicAuth)
  return request({
    url: '/auth/oauth2/token',
    headers: {
      skipToken: true,
      Authorization: basicAuth,
      'Content-Type': FORM_CONTENT_TYPE
    },
    method: 'post',
    params: {
      mobile: 'SMS@' + mobile,
      code: code,
      grant_type,
      scope
    }
  })
}
export const loginBySocial = (state, code) => {
  const grant_type = 'mobile'
  const scope = 'server'
  const basicAuth = 'Basic ' + window.btoa(import.meta.env.VITE_OAUTH2_SOCIAL_CLIENT)
  Session.set('basicAuth', basicAuth)
  return request({
    url: '/auth/oauth2/token',
    headers: {
      skipToken: true,
      Authorization: basicAuth,
      'Content-Type': FORM_CONTENT_TYPE
    },
    method: 'post',
    params: {
      mobile: state + '@' + code,
      code: code,
      grant_type,
      scope
    }
  })
}
export const sendMobileCode = (mobile) => {
  return request({
    url: '/admin/mobile/' + mobile,
    method: 'get'
  })
}
export const refreshTokenApi = (refresh_token) => {
  const grant_type = 'refresh_token'
  const scope = 'server'
  // 获取当前选中的 basic 认证信息
  const basicAuth = Session.get('basicAuth')
  return request({
    url: '/auth/oauth2/token',
    headers: {
      skipToken: true,
      Authorization: basicAuth,
      'Content-Type': FORM_CONTENT_TYPE
    },
    method: 'post',
    params: {
      refresh_token,
      grant_type,
      scope
    }
  })
}

/**
 * 校验令牌，若有效期小于半小时自动续期
 * @param refreshLock
 */
export const checkToken = (refreshTime, refreshLock) => {
  const basicAuth = Session.get('basicAuth')
  request({
    url: '/auth/token/check_token',
    headers: {
      skipToken: true,
      Authorization: basicAuth,
      'Content-Type': FORM_CONTENT_TYPE
    },
    method: 'get',
    params: {
      token: Session.getToken()
    }
  })
    .then((response) => {
      if (validateNull(response) || response.code === 1) {
        clearInterval(refreshTime)
        return
      }
      const expire = Date.parse(response.data.expiresAt)
      if (expire) {
        const expiredPeriod = expire - new Date().getTime()
        //小于半小时自动续约
        if (expiredPeriod <= 30 * 60 * 1000) {
          if (!refreshLock) {
            refreshLock = true
            useUserInfo()
              .refreshToken()
              .catch(() => {
                clearInterval(refreshTime)
              })
            refreshLock = false
          }
        }
      }
    })
    .catch(() => {
      // 发生异常关闭定时器
      clearInterval(refreshTime)
    })
}

/**
 * 获取用户信息
 */
export const getUserInfo = () => {
  return request({
    url: '/admin/auth/info',
    method: 'get'
  })
}
export const logout = () => {
  return request({
    url: '/admin/auth/logout',
    method: 'post'
  })
}
