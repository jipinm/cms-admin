import { defineStore } from 'pinia'
// import { storage } from '@wanxiang/utils'
import { Session } from '../utils/storage'

const setStorage = (tags) => {
  sessionStorage.setItem('keepAlive', JSON.stringify(tags))
}

const getStorage = () => {
  return JSON.parse(sessionStorage.getItem('keepAlive'))
}

export const useKeepAliveStore = defineStore({
  id: 'keepAlive',
  state: () => {
    return {
      keepAliveRoute: getStorage() || []
    }
  },
  actions: {
    /**
     * 新增缓存并按 LRU 规则控制队列长度
     * @param {string} route   路由名称 / 标识
     * @param {number} [maxLen] 最大允许缓存数量，可选；默认 20
     */
    add(route, maxLen = 20) {
      if (!route) return

      // 若已存在，则先移除再 push 以更新顺序
      const idx = this.keepAliveRoute.indexOf(route)
      if (idx !== -1) {
        this.keepAliveRoute.splice(idx, 1)
      }

      this.keepAliveRoute.push(route)

      // LRU: 超出阈值则移除最早的元素
      if (this.keepAliveRoute.length > maxLen) {
        const evict = this.keepAliveRoute.shift()

        // 通知外部已从 keep-alive 缓存中移除
        if (evict) {
          try {
            window.dispatchEvent(
              new CustomEvent('vue-route-cache-changed', {
                detail: { name: evict, action: 'removed' }
              })
            )
          } catch (err) {
            console.error('派发缓存移除事件失败', err)
          }
        }
      }

      setStorage(this.keepAliveRoute)
    },
    remove(route) {
      const index = this.keepAliveRoute.indexOf(route)
      if (index > -1) {
        this.keepAliveRoute.splice(index, 1)
        setStorage(this.keepAliveRoute)
      }
    },
    clear() {
      this.keepAliveRoute.length = 0
      setStorage(this.keepAliveRoute)
    }
  }
})
