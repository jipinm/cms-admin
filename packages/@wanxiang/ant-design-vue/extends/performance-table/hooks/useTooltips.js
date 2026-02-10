import { onMounted, onUnmounted, createApp, onDeactivated, onActivated } from 'vue'

import { debounce, throttle } from 'lodash-es'

// 导入自定义的Tooltip组件
import Tooltips from '../Tooltips'

// 创建一个容器用于渲染Tooltip组件
const container = document.createElement('div')
document.body.appendChild(container)

// 实例化Tooltip组件
const instance = createApp(Tooltips, {}).mount(container)

export const useTooltips = ({ container: containerRef, getTarget = () => ({}) }) => {
  const getMatchedTarget = (target) => {
    let _target = target
    while (_target && _target !== containerRef.value) {
      const { matched, result, type, text } = getTarget(_target)
      if (matched) {
        return {
          target: result,
          type,
          text
        }
      }
      _target = _target.parentNode
    }
    return {
      target: null
    }
  }

  let currentTarget = null
  // 取消debounce，使用锁
  let oldTarget = null
  const show = (e, prevent = true) => {
    // if (prevent) e.preventDefault()
    if (oldTarget === e.target) return
    oldTarget = e.target
    // 500ms后重置
    setTimeout(() => {
      oldTarget = null
    }, 500)
    const {target, type, text} = getMatchedTarget(e.target)
    if (!target || currentTarget === target) return
    if (type === undefined) {
      instance.show({
        // text: dataset.value,
        text: target.innerText,
        target: target
      })
    } else if (type === 'form-item') {
      instance.show({
        text: text,
        target: target
      })
    }
    
    const _onmouseleave = () => {
      hide()
      target.removeEventListener('mouseleave', _onmouseleave)
    }
    target.removeEventListener('mouseleave', _onmouseleave)
    target.addEventListener('mouseleave', _onmouseleave)
  }

  const unPreventShow = (e) => {
    hide()
    setTimeout(() => {
      show(e, false)
    }, 500)
  }

  // Tooltip隐藏逻辑
  const hide = (e) => {
    // const target = getTarget(e.target)
    // if (!target) return
    instance.hide()
    currentTarget = null
  }

  // 绑定Tooltip事件
  const bindTooltip = () => {
    // containerRef.value.addEventListener('mouseover', show)
    containerRef.value.addEventListener('mousemove', show)
    containerRef.value.addEventListener('keydown', unPreventShow)
    // containerRef.value.addEventListener('mouseenter', show)
    // containerRef.value.addEventListener('mouseleave', hide)
  }

  // 解绑Tooltip事件
  const unBindTooltip = () => {
    // containerRef.value?.removeEventListener('mouseover', show)
    containerRef.value?.removeEventListener('mousemove', show)
    containerRef.value?.removeEventListener('keydown', unPreventShow)
    // containerRef.value?.removeEventListener('mouseenter', show)
    // containerRef.value?.removeEventListener('mousleave', hide)
  }

  onMounted(() => {
    bindTooltip()
  })
  onUnmounted(() => {
    hide()
    unBindTooltip()
  })
  
  onDeactivated(() => {
    hide()
    unBindTooltip()
  })

  onActivated(() => {
    bindTooltip()
  })

  return {
    bindTooltip,
    unBindTooltip
  }
}
