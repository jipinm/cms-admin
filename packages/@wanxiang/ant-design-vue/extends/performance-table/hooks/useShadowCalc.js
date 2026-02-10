import { computed } from 'vue'

export default function (tableWrapperRef, scrollPos) {
  const atRight = computed(() => {
    if (
      Math.ceil(scrollPos.value.scrollLeft + tableWrapperRef.value?.getBoundingClientRect().width) >=
      tableWrapperRef.value?.scrollWidth
    )
      return true
    else return false
  })

  const atLeft = computed(() => {
    return scrollPos.value.scrollLeft == 0
  })
  return {
    atRight,
    atLeft
  }
}
