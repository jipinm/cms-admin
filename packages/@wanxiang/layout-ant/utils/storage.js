/*
 * @LastEditTime: 2024-04-15 20:32
 * @FilePath: /core-ui-ele/src/utils/storage.js
 * @Description:
 */
import Cookies from 'js-cookie'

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
    return `${__NEXT_NAME__}:${key}`
  },
  // 设置永久缓存
  set(key, val) {
    window.localStorage.setItem(Local.setKey(key), JSON.stringify(val))
  },
  // 获取永久缓存
  get(key) {
    let json = window.localStorage.getItem(Local.setKey(key))
    return json && json != 'undefined' ? JSON.parse(json) : json
  },
  // 移除永久缓存
  remove(key) {
    window.localStorage.removeItem(Local.setKey(key))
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
    if (key === 'token' || key === 'refresh_token' || key === 'tenantId') {
      Cookies.set(key, val)
    }
    window.sessionStorage.setItem(key, JSON.stringify(val))
  },
  // 获取临时缓存
  get(key) {
    if (key === 'token' || key === 'refresh_token' || key === 'tenantId') {
      // 兼容移动端
      let token = Cookies.get(key)
      if (token) return token
    }
    let json = window.sessionStorage.getItem(key)
    return JSON.parse(json)
  },
  // 移除临时缓存
  remove(key) {
    if (key === 'token' || key === 'refresh_token' || key === 'tenantId') Cookies.remove(key)
    window.sessionStorage.removeItem(key)
  },
  // 移除全部临时缓存
  clear() {
    Cookies.remove('token')
    Cookies.remove('refresh_token')
    Cookies.remove('tenantId')
    window.sessionStorage.clear()
  },
  // 获取当前存储的 token
  getToken() {
    return this.get('token')
  },
  // 获取当前的租户
  getTenant() {
    if (import.meta.env.VITE_DEV_TENANTID && import.meta.env.MODE == 'development') {
      return import.meta.env.VITE_DEV_TENANTID
    }
    return Session.get('tenantId') ? Session.get('tenantId') : undefined
  },
  // 获取当前的租户
  getTenantCode() {
    // return 1
    return Session.get('tenantCode') ? Session.get('tenantCode') : undefined
  }
}
