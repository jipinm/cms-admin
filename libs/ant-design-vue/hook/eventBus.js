import { ref } from 'vue'

export const useEventBus = () => {
  const events = {}
  const on = (eventName, fn) => {
    events[eventName] = events[eventName] || []
    events[eventName].push(fn)
  }
  const off = (eventName, fn) => {
    if (fn) {
      events[eventName] = (events[eventName] || []).filter((v) => v !== fn)
    } else {
      events[eventName] = []
    }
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
  return {
    eventBus: {
      on,
      off,
      emit
    }
  }
}

export const useRuntimeStore = () => {
  const state = ref({})
  const { eventBus } = useEventBus()
  const setItem = (key, value) => {
    state.value = {
      ...state.value,
      [key]: value
    }
  }
  const getItem = (key) => {
    return state.value[key]
  }
  return {
    state,
    getItem,
    setItem,
    ...eventBus
  }
}
