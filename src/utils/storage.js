/*
 * @LastEditTime: 2024-04-15 20:32
 * @FilePath: /core-ui-ele/src/utils/storage.js
 * @Description:
 */
import Cookies from 'js-cookie'
import { getDefaultTenant } from './tenant'

const need2CookiesKey = ['access_token', 'refresh_token', 'tenantId', 'tenantCode', 'userInfos']

const keyAddPrefix = (key) => {
  if (need2CookiesKey.includes(key)) {
    return key
  } else {
    return `${import.meta.env.VITE_STORY_KEY}:${key}`
  }
}

/**
 * window.localStorage 浏览器永久缓存
 * @method set 设置永久缓存
 * @method get 获取永久缓存
 * @method remove 移除永久缓存
 * @method clear 移除全部永久缓存
 */

export const Local = {
  // 查看 v2.4.3版本更新日志修改
  setKey(key) {
    // @ts-ignore
    return keyAddPrefix(key)
  },
  // 设置永久缓存
  set(key, val) {
    window.localStorage.setItem(keyAddPrefix(key), JSON.stringify(val))
  },
  // 获取永久缓存
  get(key) {
    let json = window.localStorage.getItem(keyAddPrefix(key))
    return json && json != 'undefined' ? JSON.parse(json) : json
  },
  // 移除永久缓存
  remove(key) {
    window.localStorage.removeItem(keyAddPrefix(key))
  },
  // 移除全部永久缓存
  clear() {
    window.localStorage.clear()
  }
}

/**
 * window.sessionStorage 浏览器临时缓存
 * @method set 设置临时缓存
 * @method get 获取临时缓存
 * @method remove 移除临时缓存
 * @method clear 移除全部临时缓存
 */
export const Session = {
  // 设置临时缓存
  set(key, val) {
    if (need2CookiesKey.includes(key)) {
      Cookies.set(key, val, { expires: 1 }) // 默认设置1天有效期
    }
    window.sessionStorage.setItem(keyAddPrefix(key), JSON.stringify(val))
  },
  // 获取临时缓存
  get(key) {
    if (need2CookiesKey.includes(key)) {
      // 兼容移动端
      let token = Cookies.get(key)
      if (token) return token
    }
    let json = window.sessionStorage.getItem(keyAddPrefix(key))
    try {
      return JSON.parse(json)
    } catch (error) {
      return json
    }
  },
  // 移除临时缓存
  remove(key) {
    if (need2CookiesKey.includes(key)) Cookies.remove(key)
    window.sessionStorage.removeItem(keyAddPrefix(key))
  },
  // 移除全部临时缓存
  clear() {
    Cookies.remove('access_token')
    Cookies.remove('refresh_token')
    Cookies.remove('tenantId')
    Cookies.remove('tenantCode')
    window.sessionStorage.clear()
  },
  // 获取当前存储的 token
  getToken() {
    return this.get('token')
  },
  // 获取当前的租户
  getTenant() {
    return Session.get('tenantId') ?? getDefaultTenant().id
    // return Session.get('tenantId')
  },
  // 获取当前的租户
  getTenantCode() {
    // return 1
    return Session.get('tenantCode') ?? getDefaultTenant().code
    // return Session.get('tenantCode')
  }
}
