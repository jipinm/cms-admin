import { computed, ref, reactive, unref, watch, watchEffect } from 'vue'

const transfer = ({
  list,
  parentRowKey = null,
  getRowKey,
  defaultHeight,
  expandedChildrenMap,
  level = 0,
}) => {
  const arr = []
  for (let i = 0; i < list.length; i++) {
    const item = list[i]
    const preItem = list[i - 1] || {}
    const nextItem = list[i + 1] || {}
    const result = {
      rowKey: getRowKey(item),
      level,
      preRowKey: getRowKey(preItem),
      nextRowKey: getRowKey(nextItem),
      parentRowKey,
      expandedRowStatus: false,
    }
    if (item.children) {
      result.expandChildren = expandedChildrenMap[result.rowKey]
      result.children = transfer({
        list: item.children,
        parentRowKey: result.rowKey,
        getRowKey,
        defaultHeight,
        expandedChildrenMap,
        level: level + 1,
      })
      result.childrenRowKeys = result.children.reduce(
        (t, n) => t.concat(n.childrenRowKeys || []).concat(n.rowKey),
        []
      )
      // result.height = result.children.reduce((t, n) => (t += n.height), 0)
      result.height = defaultHeight
    } else {
      result.height = defaultHeight
    }
    arr.push(result)
  }
  return arr
}

const fixRowIndex = (list, countState = { value: -1 }) => {
  for (let i = 0; i < list.length; i++) {
    const item = list[i]
    item.rowIndex = countState.value += 1
    if (item.expandChildren) {
      fixRowIndex(item.children || [], countState)
    }
  }
}

const getMap = (list, defaultValue = {}) => {
  return list.reduce((t, n) => {
    t[n.rowKey] = n
    if (n.children) {
      getMap(n.children, defaultValue)
    }
    return t
  }, defaultValue)
}

export const useRows = (props, { getRowKey }) => {
  const finalRowState = ref([])

  const rowStateMap = computed(() => {
    const result = getMap(finalRowState.value, {})
    return result
  })

  const init = () => {
    getRowKey = unref(getRowKey)
    const dataSource = props.dataSource
    const expandedChildrenMap = props.defaultExpandedRowKeys.reduce(
      (t, n) => ((t[n] = 1), t),
      {}
    )
    finalRowState.value = transfer({
      list: dataSource,
      parentRowKey: null,
      getRowKey,
      defaultHeight: props.bodyCellHeight,
      expandedChildrenMap,
      level: 0,
    })
    fixRowIndex(finalRowState.value)
  }

  init()

  watch(
    () => props.dataSource,
    () => {
      init()
    }
  )

  const onRowStateChange = (state, newState) => {
    const currentState = rowStateMap.value[state.rowKey] || {}
    for (let i in newState) {
      currentState[i] = newState[i]
    }
    fixRowIndex(finalRowState.value)
  }
  const getLastRowIndex = (list) => {
    const item = list.slice(-1)[0] || {}
    let lastIndex = item.rowIndex || 0
    if (item.expandChildren && item.children?.length) {
      lastIndex = getLastRowIndex(item.children)
    }
    return lastIndex
  }
  const lastRowIndex = computed(() => {
    return getLastRowIndex(finalRowState.value)
  })

  return {
    finalRowState,
    rowStateMap,
    onRowStateChange,
    lastRowIndex,
  }
}
