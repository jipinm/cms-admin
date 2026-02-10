// 引入Vue的响应式和依赖注入功能
import { inject, provide, ref, reactive, computed } from 'vue'

// 引入lodash的节流函数
import { throttle } from 'lodash'

// 定义一个唯一的符号，用于在Vue的依赖注入系统中标识表格上下文
export const TableContextKey = Symbol('TableContextProps')

/**
 * 提供表格上下文属性的函数
 * @param {Object} props - 表格组件的属性
 */
export const useProvideTable = (props) => {
  provide(TableContextKey, props)
}

/**
 * 注入表格上下文属性的函数
 * @returns {Object} - 表格组件的属性
 */
export const useInjectTable = () => {
  return inject(TableContextKey, {})
}
