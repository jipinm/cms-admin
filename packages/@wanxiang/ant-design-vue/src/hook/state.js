import { ref } from 'vue'

export const useState = (defaultValue = false) => {
  const state = ref(defaultValue)
  const setState = (value) => {
    state.value = value
  }

  return [state, setState]
}
