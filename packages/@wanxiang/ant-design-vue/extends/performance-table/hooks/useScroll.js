import { ref, reactive, onMounted, onUnmounted, computed, watch, onActivated, onDeactivated } from 'vue'

const scrollPosGroup = reactive({
  // scrollLeft: 0,
  // scrollTop: 0
})

export const getScrollPos = (tableKey) => {
  return scrollPosGroup[tableKey]
}

export const useScroll = (tableKey, containerRef, getScroll = (v) => v, asyncScroll = () => {}) => {
  const unWatcher = {}

  const scrollPos = computed({
    get() {
      return (
        scrollPosGroup[tableKey] || {
          scrollLeft: 0,
          scrollTop: 0
        }
      )
    },
    set(v) {
      scrollPosGroup[tableKey] = v
    }
  })

  const keys = ['scrollLeft']

  const scrollEvent = (e) => {
    const { scrollLeft, scrollTop } = e.target
    const result = getScroll({ scrollLeft, scrollTop })

    scrollPos.value = {
      ...scrollPos.value,
      ...result
    }
  }

  onMounted(() => {
    containerRef.value?.addEventListener('scroll', scrollEvent)
    keys.forEach((key) => {
      unWatcher[key] = watch(
        () => scrollPos.value[key],
        () => {
          asyncScroll(scrollPos.value)
        }
      )
    })
  })

  onUnmounted(() => {
    containerRef.value?.removeEventListener('scroll', scrollEvent)
    keys.forEach((key) => {
      try {
        unWatcher[key]()
      } catch (e) {
        console.error(e)
      }
    })
  })

  const scrollPos_ = ref({
    scrollLeft: 0,
    scrollTop: 0
  })
  onDeactivated(() => {
    // 需要记录滚动位置
    scrollPos_.value.scrollLeft = scrollPos.value.scrollLeft
    scrollPos_.value.scrollTop = scrollPos.value.scrollTop
    console.log('onDeactivated', scrollPos_.value, tableKey)
  })
  onActivated(() => {
    containerRef.value.scrollTo(scrollPos_.value.scrollLeft, scrollPos_.value.scrollTop)
    console.log('onActivated', scrollPos_.value, tableKey)
  })

  return {
    scrollPos
  }
}
