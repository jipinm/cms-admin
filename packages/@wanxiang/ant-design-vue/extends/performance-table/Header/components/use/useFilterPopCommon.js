import { nextTick, onMounted, onUnmounted, watch } from 'vue'

export default function (va, fn, emits) {
  va.open = false
  va.btnLoading = false
  va.focusRef = null

  fn.close = (e) => {
    if (e?.target?.getAttribute?.('class')?.includes('ant-picker-time-panel-cell-inner')) return
    va.open = false
  }
  fn.handleReset = () => {
    fn.clear()
    fn.query(() => fn.close())
  }
  fn.getPopupContainer = () => {
    return document.querySelector('.adminui-main')
  }
  fn.clickStop = async (e) => {
    e.stopPropagation()
  }
  fn.query = (afterQuery) => {
    emits('filter', {
      value: va.queryValue,
      filterType: va.filterType,
      clear: fn.clear,
      setLoading: (val) => (va.btnLoading = val),
      afterQuery
    })
  }

  // 监听open，如果打开则自动聚集
  watch(
    () => va.open,
    async (newVal) => {
      if (newVal) {
        await nextTick()
        setTimeout(() => {
          if (va.focusRef) {
            va.focusRef.focus()
          }
        })
      }
    }
  )

  // 点击外侧要关闭弹窗
  onMounted(() => {
    window.removeEventListener('click', fn.close)
    window.addEventListener('click', fn.close)
  })
  onUnmounted(() => {
    window.removeEventListener('click', fn.close)
  })
}
