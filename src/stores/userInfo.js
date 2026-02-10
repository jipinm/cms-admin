import { defineStore } from 'pinia'
import { Session } from '@/utils/storage'
import {
  getUserInfo,
  login,
  loginByTicket,
  loginByMobile,
  loginBySocial,
  refreshTokenApi
} from '@/api/login/index'
import { useMessage } from '@/hooks/message'

/**
 * @function useUserInfo
 * @returns {UserInfosStore}
 */
export const useUserInfo = defineStore('userInfo', {
  state: () => ({
    token: Session.get('token'),
    refresh_token: Session.get('refresh_token'),
    useHasInited: false,
    userInfos: {
      user: {},
      userName: '',
      photo: '',
      time: 0,
      roles: [],
      authBtnList: [],
      attributes: {},
      site: {}
    }
  }),
  getters: {
    getInfo(state) {
      return state.userInfos
    }
  },
  actions: {
    setToken(data) {
      Session.set('access_token', data.accessToken)
      // Session.set('refresh_token', data.refresh_token)

      this.token = data.accessToken
      // this.refresh_token = data.refresh_token
    },
    /**
     * 登录方法
     * @function login
     * @async
     * @param {Object} data - 登录数据
     * @returns {Promise<Object>}
     */
    async login(data) {
      try {
        const res = await login(data)
        this.setToken(res.data)
        return res.data
      } catch (err) {
        useMessage().error(err?.msg || '系统异常请联系管理员')
        return Promise.reject(err)
      }
    },
    /**
     * 登录方法
     * @function login
     * @async
     * @param {Object} data - 登录数据
     * @returns {Promise<Object>}
     */
    async loginByTicket(data) {
      try {
        const res = await loginByTicket(data)
        this.setToken(res.data)
        return res.data
      } catch (err) {
        useMessage().error(err?.msg || '系统异常请联系管理员')
        return Promise.reject(err)
      }
    },
    /**
     * 手机登录方法
     * @function loginByMobile
     * @async
     * @param {Object} data - 登录数据
     * @returns {Promise<Object>}
     */
    async loginByMobile(data) {
      try {
        const res = await loginByMobile(data.mobile, data.code)
        this.setToken(res.data)
        return res.data
      } catch (err) {
        useMessage().error(err?.msg || '系统异常请联系管理员')
        return Promise.reject(err)
      }
    },
    /**
     * 社交账号登录方法
     * @function loginBySocial
     * @async
     * @param {string} state - 状态
     * @param {string} code - 代码
     * @returns {Promise<Object>}
     */
    async loginBySocial(state, code) {
      try {
        const res = await loginBySocial(state, code)
        this.setToken(res.data)
        return res.data
      } catch (err) {
        useMessage().error(err?.msg || '系统异常请联系管理员')
        return Promise.reject(err)
      }
    },
    /**
     * 刷新token方法
     * @function refreshToken
     * @async
     * @returns {Promise<any>}
     */
    async refreshToken() {
      try {
        const res = await refreshTokenApi(this.refreshToken)
        this.setToken(res.data)
        return res.data
      } catch (err) {
        useMessage().error(err.msg)
        return Promise.reject(err)
      }
    },
    /**
     * 获取用户信息方法
     * @function setUserInfos
     * @async
     */
    async getUserInfos() {
      try {
        const res = await getUserInfo()
        const userInfo = {
          user: res.data?.nickname,
          userName: res.data?.username,
          time: new Date().getTime(),
          roles: res.data?.roles,
          authBtnList: res.data?.permissions,
          attributes: res.data?.attributes,
          site: res.data?.site
        }

        this.userInfos = userInfo
        this.useHasInited = true
        // 把数据从pinia中取出，方便子应用读取
        Session.set('userInfos', userInfo)
        // 埋点
        // gdp('setUserId', res.data.sysUser.userId)
        return userInfo
      } catch (err) {
        useMessage().error(err.msg)
        return Promise.reject(err)
      }
    },

    /**
     * 退出方法
     * @function logout
     * @async
     */
    logout() {
      Session.clear()
      location.reload()
      useMessage().success('您已成功退出登录！')
    }
  }
})
