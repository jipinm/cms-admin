import { defineStore } from 'pinia'
// import { storage } from '@wanxiang/utils'
const STORY_KEY = import.meta.env.VITE_STORY_KEY
// const expTime = 7 * 24 * 60 * 60 * 1000

function getKey(userId) {
  return `${STORY_KEY}:viewTags:${userId}`
}

function getUserInfo() {
  const userInfos = window.sessionStorage.getItem('userInfos')
  return userInfos ? JSON.parse(userInfos) : null
}

// const setStorage = (tags) => {
// 	storage.set('viewTags', tags, expTime, 0)
// }

export const useViewTagsStore = defineStore({
  id: 'viewTags',
  state: () => {
    const user = getUserInfo()
    if (!user || !user.user?.userId) {
      return { viewTags: [] }
    }

    const key = getKey(user.user.userId)
    let viewTags = []

    try {
      const raw = window.localStorage.getItem(key)
      viewTags = raw ? JSON.parse(raw) : []
    } catch (e) {
      console.error('解析 viewTags 失败', e)
    }

    return {
      // viewTags: storage.get('viewTags', 0) || []
      viewTags
    }
  },
  actions: {
    // 将 setStorage 作为 action 注册进去
    setStorage(tags) {
      const user = getUserInfo()
      if (!user || !user.user?.userId) return
      const key = getKey(user.user.userId)
      window.localStorage.setItem(key, JSON.stringify(tags))
    },

    add(route) {
      const target = this.viewTags.find((item) => item.fullPath === route.fullPath)
      const isName = route.name
      if (!target && isName) {
       this.viewTags.push({
          fullPath: route.fullPath,
          path: route.path,
          name: route.name,
          href: route.fullPath,
          query: route.query || {}, // 添加查询参数
          params: route.params || {}, // 添加路由参数
          meta: { title: route.meta?.title || '未命名' }
        })
      }
      this.setStorage(this.viewTags)
    },
    remove(route) {
      this.viewTags.forEach((item, index) => {
        if (item.fullPath === route.fullPath) {
          this.viewTags.splice(index, 1)
        }
      })
      this.setStorage(this.viewTags)
    },
    update(route) {
      this.viewTags.forEach((item) => {
        if (item.fullPath === route.fullPath) {
          item.meta = { title: route.meta?.title || item.meta?.title || '未命名' }
          item.path = route.path || item.path
          item.name = route.name || item.name
        }
      })
      this.setStorage(this.viewTags)
    },
    updateTitle(title = '') {
      const nowFullPath = location.hash.substring(1)
      this.viewTags.forEach((item) => {
        if (item.fullPath == nowFullPath) {
          item.meta.title = title
        }
      })
      this.setStorage(this.viewTags)
    },
    reset(viewTags = []) {
      this.viewTags = viewTags || []
      this.setStorage(this.viewTags)
    },
    clear() {
      this.viewTags = []
      this.setStorage(this.viewTags)
    }
  }
})
