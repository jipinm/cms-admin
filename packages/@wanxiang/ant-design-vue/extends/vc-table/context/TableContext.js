// 引入Vue的响应式和依赖注入功能
import { inject, provide, ref, reactive, computed, watchEffect } from 'vue'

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

/**
 * 性能优化钩子，用于处理表格的滚动和列渲染
 * @param {Ref<Array<Object>>} flattenColumns - 展平后的列定义数组
 * @param {Ref<HTMLElement>} scrollBodyRef - 滚动区域的DOM元素引用
 * @returns {Object} - 包含滚动事件处理函数和获取渲染用列与行的方法的对象
 */
export const usePerformance = (flattenColumns, scrollBodyRef) => {
  // 定义固定在左侧、右侧和不固定的列的响应式引用
  const fixedLeftColumns = ref([])
  const fixedRightColumns = ref([])
  const staticColumns = ref([])

  // 定义固定列和静态列的宽度变量
  let fixLeftWidth = 0
  let fixRightWidth = 0
  let staticWidth = 0
  let fixedRightLastIndex = -1

  const bodyWidth = ref(0)
  const bodyHeight = ref(0)

  // 监听flattenColumns的变化，更新列的定义和宽度
  watchEffect(() => {
    fixedLeftColumns.value = flattenColumns.value.filter(
      (col) => (col.fixed && col.fixed !== 'right') || col.INTERNAL_COL_DEFINE
    )
    fixLeftWidth = fixedLeftColumns.value.reduce((a, b) => a + parseFloat(b.width), 0)

    fixedRightColumns.value = flattenColumns.value.filter(
      (col) => col.fixed && col.fixed === 'right'
    )
    let left = bodyWidth.value
    for (let i = fixedRightColumns.value.length - 1; i >= 0; i--) {
      const column = fixedRightColumns.value[i]
      if (fixedRightLastIndex === -1) {
        fixedRightLastIndex = column.index$
      }
      left = left - column.width
      column.left$ = left
    }
    fixRightWidth = fixedRightColumns.value.reduce((a, b) => a + parseFloat(b.width), 0)

    staticColumns.value = flattenColumns.value.filter(
      (col) => !col.fixed && !col.INTERNAL_COL_DEFINE
    )
    staticWidth = staticColumns.value.reduce((a, b) => a + parseFloat(b.width), 0)
  })

  /**
   * 获取滚动区域的尺寸
   * @returns {Array<number>} - 包含宽度和高度的数组
   */
  const getScrollBodySize = () => {
    const el = scrollBodyRef.value
    console.log('🚀 ~ getScrollBodySize ~ el:', el)
    console.dir(el)

    return bodyWidth.value
      ? [bodyWidth.value, bodyHeight.value]
      : (el && [(bodyWidth.value = el.offsetWidth), (bodyHeight.value = el.offsetHeight)]) || []

    // const el = scrollBodyRef.value
    // if (el) {
    //   return [el.offsetWidth, el.offsetHeight]
    // } else {
    //   return []
    // }
  }

  // 定义行和列的位置状态
  const rowPosi = reactive({
    start: 0,
    end: 10
  })
  const colPosi = reactive({
    start: 0,
    end: 9
  })

  // 定义单元格的高度和滚动偏移值
  const CELL_HEIGHT = 44
  const OFFSET = 50

  /**
   * 滚动事件处理函数，使用节流优化性能
   * @param {Event} e - 滚动事件对象
   */
  const onScroll = throttle((e) => {
    const target = e.target
    const [containerWidth, containerHeight] = getScrollBodySize()
    if (target) {
      const { scrollLeft, scrollTop } = target
      const columns = flattenColumns.value

      // 处理左右滚动，更新列的位置
      for (let i = 0; i < columns.length; i++) {
        const col = columns[i]
        if (col.fixed) {
          continue
        }

        if (
          col.left$ - fixLeftWidth <= scrollLeft &&
          col.left$ - fixLeftWidth + col.width >= scrollLeft
        ) {
          colPosi.start = col.index$
        }

        if (col.left$ + col.width >= scrollLeft + containerWidth - OFFSET) {
          colPosi.end = col.index$
          break
        }
      }

      // 处理上下滚动，更新行的位置
      const startRowIndex = Math.floor((scrollTop - OFFSET) / CELL_HEIGHT) - 5
      const endRowIndex = Math.ceil((scrollTop + containerHeight + OFFSET) / CELL_HEIGHT) + 5

      rowPosi.start = startRowIndex < 0 ? 0 : startRowIndex
      rowPosi.end = endRowIndex
    }
  }, 60)

  /**
   * 获取当前需要渲染的列数组
   * @returns {Array<Object>} - 渲染用的列数组
   */
  const getFlattenCols = () => {
    const list = flattenColumns.value.filter((v) => {
      // return true
      return (
        v.fixed || v.INTERNAL_COL_DEFINE || (v.index$ <= colPosi.end && v.index$ >= colPosi.start)
      )
    })
    console.log('🚀 ~ list ~ flattenColumns:', flattenColumns)
    console.log('🚀 ~ list ~ list:', list)
    return list
  }

  /**
   * 获取当前需要渲染的行数组
   * @param {Array<Object>} rows - 全量的行数据
   * @returns {Array<Object>} - 渲染用的行数组
   */
  const getFlattenRows = (rows) => {
    const [containerWidth] = getScrollBodySize()
    if (containerWidth) {
      return rows.slice(rowPosi.start, rowPosi.end)
    }
    return []
  }

  /**
   * 获取表格容器的样式
   * @param {HTMLElement} parentNodeRef - 表格容器的DOM元素引用
   * @param {Array<Object>} data - 表格数据
   * @returns {Object} - 表格容器的样式对象
   */
  const getContainerStyle = (parentNodeRef, data) => {
    return {
      position: 'relative',
      width: '100%',
      height: data.length * CELL_HEIGHT + 'px'
    }
  }

  /**
   * 获取行的样式
   * @param {Object} params - 包含索引信息的对象
   * @param {number} index$ - 当前数据列表中的索引
   * @returns {Object} - 行的样式对象
   */
  const getRowStyle = ({ index }, index$) => {
    return {
      // width: '100%',
      width: bodyWidth.value + 'px',
      position: 'relative',
      height: CELL_HEIGHT + 'px',
      transform: `translateY(${(index - index$) * CELL_HEIGHT}px)`
    }
  }

  /**
   * 获取列的样式
   * @param {Object} column - 列定义对象
   * @param {number} index - 列的索引
   * @returns {Object} - 列的样式对象
   */
  const getColStyle = (column, index) => {
    if (!column.fixed) {
      return {
        position: 'absolute !important',
        left: column.left$ + 'px',
        width: parseFloat(column.width) + 'px',
        height: CELL_HEIGHT + 'px',
        top: 0
      }
    } else if (column.fixed === 'right') {
      return {
        position: 'sticky',
        left: column.left$ - 6 + 'px',
        width: parseFloat(column.width) + 'px',
        height: CELL_HEIGHT + 'px'
        // backgroundColor: ['red', 'green', 'yellow'][index % 3]
      }
    }
    return {
      width: parseFloat(column.width) + 'px'
    }
  }

  // 返回性能优化相关的函数和方法
  return {
    onScroll,
    getFlattenRows,
    getFlattenCols,
    getContainerStyle,
    getRowStyle,
    getColStyle
  }
}
