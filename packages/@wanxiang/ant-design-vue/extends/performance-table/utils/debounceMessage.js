import { message } from 'ant-design-vue'
import { debounce, throttle } from 'lodash'

// 节流配置
const DELAY = 3000 // 节流延迟时间，设置为message默认持续时间

const messageCache = {}

// 创建节流 Message 函数
const createDebounceMessage = (type) => {
  return (content, duration) => {
    if (messageCache[JSON.stringify(content) + type]) {
      return
    } else {
      message[type](content, duration)
      messageCache[JSON.stringify(content) + type] = true
      setTimeout(() => {
        delete messageCache[JSON.stringify(content) + type]
      }, DELAY)
    }
  }
}

// 导出防抖后的 Message 方法
export const debounceMessage = {
  info: createDebounceMessage('info'),
  success: createDebounceMessage('success'),
  error: createDebounceMessage('error'),
  warning: createDebounceMessage('warning'),
  loading: createDebounceMessage('loading'),
  warn: createDebounceMessage('warn')
}
