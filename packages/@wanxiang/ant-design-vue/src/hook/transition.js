import { ref, getCurrentInstance, onUpdated, onBeforeUpdate } from 'vue'

// 注意需要设置对应的key 过渡时间

export const useTransition = (rowKey, target = '.el-table__row') => {
  if (!rowKey) {
    throw '无效的' + rowKey
  }
  const instance = getCurrentInstance()
  const prevRectMap = {}

  const ctx = instance.ctx

  onBeforeUpdate(() => {
    const list = Array.from(ctx.$el.querySelectorAll(target))
    for (let i = 0, l = list.length; i < l; i++) {
      const el = list[i]
      const flag = el.className.match(/transition-row-(\d+)/)[1]
      prevRectMap[flag] = el.getBoundingClientRect()
    }
  })

  onUpdated(() => {
    const list = Array.from(ctx.$el.querySelectorAll(target))
    for (let i = 0, l = list.length; i < l; i++) {
      const el = list[i]
      const flag = el.className.match(/transition-row-(\d+)/)[1]
      const firstRect = prevRectMap[flag]
      const lastRect = el.getBoundingClientRect()
      if (firstRect) {
        const transX = firstRect.left - lastRect.left
        const transY = firstRect.top - lastRect.top
        el.style.transition = 'none'
        el.style.transform = `translate3D(${transX}px,${transY}px,0)`
      } else {
        el.style.transition = 'none'
        el.style.transform = `translate3D(0,-50px,0) scale(2)`
      }
    }
    setTimeout((_) => {
      list.forEach((d) => {
        d.style.transition = ''
        d.style.transform = ''
      })
    })
  })

  const rowClassName = ({ row }) => {
    return `transition-row-${row[rowKey]}`
  }
  return {
    rowClassName
  }
}
