import { onUnmounted } from 'vue'

export const useEventBus = () => {
  let events = {}

  const on = (eventName, fn) => {
    events[eventName] = events[eventName] || []
    events[eventName].push(fn)
  }
  const emit = (eventName, ...args) => {
    const fns = events[eventName] || []
    try {
      fns.forEach((fn) => {
        fn(...args)
      })
    } catch (e) {
      console.log(`emit event ${eventName} error, ${e}`)
    }
  }
  const off = (eventName, fn) => {
    if (fn) {
      events[eventName] = (events[eventName] || []).filter((v) => v !== fn)
    } else if (eventName) {
      events[eventName] = []
    } else {
      events = {}
    }
  }

  return {
    on,
    emit,
    off
  }
}
