// Object.defineProperty(window.history, 'pushState', {
//   value: window.history.pushState
// })
/* 埋点插件，设置history为只读。乾坤框架会覆盖window.history，导致无法监听路由变化，这里做一下兼容处理 */
const historyPushStateDescriptor = Object.getOwnPropertyDescriptor(window.history, 'pushState')
if (historyPushStateDescriptor && !historyPushStateDescriptor.writable) {
  const oldHistory = window.history
  const newHistory = Object.create(oldHistory)
  Object.defineProperty(newHistory, 'length', {
    get() {
      return oldHistory.length
    }
  })
  Object.defineProperty(newHistory, 'scrollRestoration', {
    get() {
      return oldHistory.scrollRestoration
    }
  })
  Object.defineProperty(newHistory, 'state', {
    get() {
      return oldHistory.state
    }
  })
  Object.defineProperty(newHistory, 'pushState', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: oldHistory.pushState.bind(oldHistory)
  })
  Object.defineProperty(newHistory, 'replaceState', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: oldHistory.replaceState.bind(oldHistory)
  })
  Object.defineProperty(window, 'history', {
    configurable: true,
    enumerable: true,
    get() {
      return newHistory
    }
  })
}
