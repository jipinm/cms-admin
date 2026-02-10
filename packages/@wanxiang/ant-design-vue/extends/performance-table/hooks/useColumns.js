import { watchEffect, nextTick, onUnmounted, ref } from 'vue'

import {
  ROW_SELECTION_KEY,
  ROW_EXPAND_CHILDREN_KEY,
  ROW_EXPANDED_RENDER_KEY,
  ROW_TREE_KEY,
  DEFAULT_CELL_WIDTH,
  CELL_SEQ_KEY,
  specialKeys
} from '../const'

const transformColumns = (props, slots) => {
  const arr = []

  const { rowSelection, dataSource, childrenColumnName, seq } = props

  const hasFixedLeft = props.columns.some((v) => v.fixed && v.fixed !== 'right')
  // 展开行
  if (slots.expandedRowRender) {
    // todo
    // arr.unshift({
    //   dataIndex: ROW_EXPAND_CHILDREN_KEY,
    //   width: 48,
    //   fixed: true,
    //   columnSortKey: -1
    // })
  }

  if (seq && !props.columns.some((item) => item.title == '序号')) {
    arr.unshift({
      title: '序号',
      dataIndex: CELL_SEQ_KEY,
      width: 60,
      fixed: hasFixedLeft,
      columnSortKey: -1,
      align: 'center'
    })
  }
  // 树结构
  // const hasRowChildren = dataSource.some((v) => v[childrenColumnName]?.length)
  // if (hasRowChildren) {
  //   arr.unshift({
  //     dataIndex: ROW_TREE_KEY,
  //     width: 48,
  //     fixed: true,
  //     columnSortKey: -1
  //   })
  // }
  // 选中项
  if (rowSelection) {
    arr.unshift({
      dataIndex: ROW_SELECTION_KEY,
      width: 48,
      fixed: 'left',
      columnSortKey: -1
    })
  }

  return arr.concat(props.columns)
}

const getFixed = (fixed) => {
  switch (fixed) {
    case 'left':
    case true:
      return 'left'
    case 'right':
      return 'right'
    default:
      return 'static'
  }
}

export const getFixedIndex = (state) => {
  return { left: 0, static: 1, right: 2 }[state.fixed || 'static']
}

export const useColumns = ({ props, slots }) => {
  const finalColumnState = ref([])

  const columnsMap = ref({})

  let columns

  const getColumnByIndex = (start, end = start + 1) => {
    return columns.slice(start, end)
  }

  watchEffect((...args) => {
    columns = transformColumns(props, slots)

    const hasChildRows = props.dataSource.some((v) => {
      return v[props.childrenColumnName]?.length
    })

    columnsMap.value = columns.reduce((total, item, index) => {
      total[item.dataIndex] = item
      return total
    }, {})

    const states = columns.map((column, index) => {
      const { width, fixed, dataIndex } = column

      return {
        width,
        fixed,
        dataIndex,
        columnIndex: index
      }
    })

    const stateGroup = {}

    states.forEach((item) => {
      const fixed = getFixed(item.fixed)
      stateGroup[fixed] = stateGroup[fixed] || (stateGroup[fixed] = [])
      stateGroup[fixed].push(item)
    })
    let showChildExpandPlaceholder = false
    let showExpandedRowRenderPlaceholder = false

    finalColumnState.value = ['left', 'static', 'right'].reduce((total, fixed) => {
      const list = stateGroup[fixed]
      if (list && list.length) {
        let left = 0
        let width = 0
        list.forEach((state, index) => {
          // const state = v.state
          state.width = state.width || DEFAULT_CELL_WIDTH
          state.left = left
          state.fixed = fixed
          left += state.width
          width += state.width

          // 给tree data 保留展开行 按钮的位置
          if (
            !(showChildExpandPlaceholder || showExpandedRowRenderPlaceholder) &&
            !specialKeys.includes(state.dataIndex)
          ) {
            state.isFirstColumn = true
            if (!showChildExpandPlaceholder && hasChildRows)
              state.showChildExpandPlaceholder = showChildExpandPlaceholder = true
            if (!showExpandedRowRenderPlaceholder && slots.expandedRowRender)
              state.showExpandedRowRenderPlaceholder = showExpandedRowRenderPlaceholder = true
          }
        })

        total.push({ fixed, list, width })
      } else {
        total.push({ fixed, list: [], width: 0 })
      }
      return total
    }, [])
  })

  const onColumnStateChange = (newState) => {
    const { list = [] } = finalColumnState.value[getFixedIndex(newState)] || {}

    const target = list.find((v) => v.dataIndex === newState.dataIndex)

    if (target) {
      Object.assign(target, newState)
    }
  }

  const onColumnStatesChange = async (stateGroup, callback = () => {}) => {
    const index = getFixedIndex(stateGroup)
    finalColumnState.value.splice(index, 1, stateGroup)
    await nextTick()
    callback()
  }

  return {
    finalColumnState,
    columnsMap,
    onColumnStateChange,
    onColumnStatesChange,
    getColumnByIndex
  }
}
