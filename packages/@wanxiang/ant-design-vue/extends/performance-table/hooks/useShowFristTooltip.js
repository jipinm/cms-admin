import { onMounted, onUnmounted, createApp, onDeactivated, onActivated } from 'vue'

import { debounce, throttle } from 'lodash-es'

// 导入自定义的Tooltip组件
import Tooltips from '../Tooltips'

// 创建一个容器用于渲染Tooltip组件
const container = document.createElement('div')
document.body.appendChild(container)

// 实例化Tooltip组件
const instance = createApp(Tooltips, {}).mount(container)

export const useShowFirstTooltip = ({ container: containerRef }) => {
  // 此use返回一个函数，调用该函数可显示第一个校验tooltip
  const getMatchedTarget = () => {
    // 直接找到第一个带校验信息的target
    const target = document.querySelector(
      '.form-table-validate-item:has(.ant-form-item-explain-error)'
    )
    if (!target) return { target: null }
    const errorText = target.querySelector('.ant-form-item-explain-error')?.textContent
    const result_ = {
      matched: errorText ? true : false,
      result: target.parentNode.parentNode,
      type: 'form-item',
      text: errorText
    }
    const { matched, result, type, text } = result_
    return {
      target: result,
      type,
      text
    }
  }
  const show = () => {
    const { target, type, text } = getMatchedTarget()
    if (!target) return
    instance.show({
      text: text,
      target: target
    })
    const _onmouseleave = () => {
      hide()
      target.removeEventListener('mouseleave', _onmouseleave)
    }
    target.removeEventListener('mouseleave', _onmouseleave)
    target.addEventListener('mouseleave', _onmouseleave)
  }

  // Tooltip隐藏逻辑
  const hide = () => {
    instance.hide()
  }

  const bind = () => {
    // 绑定Tooltip事件
    containerRef.value?.addEventListener('mousemove', hide)
    containerRef.value?.addEventListener('scroll', hide)
    containerRef.value?.addEventListener('wheel', hide)
    window.addEventListener('scroll', hide)
    window.addEventListener('wheel', hide)
  }

  const unBind = () => {
    // 解绑Tooltip事件
    containerRef.value?.removeEventListener('mousemove', hide)
    containerRef.value?.removeEventListener('scroll', hide)
    containerRef.value?.removeEventListener('wheel', hide)
    window.removeEventListener('scroll', hide)
    window.removeEventListener('wheel', hide)
  }

  onMounted(() => {
    bind()
  })

  onActivated(() => {
    bind()
  })

  onUnmounted(() => {
    hide()
    unBind()
  })
  onDeactivated(() => {
    hide()
    unBind()
  })

  return {
    show,
    hide
  }
}
