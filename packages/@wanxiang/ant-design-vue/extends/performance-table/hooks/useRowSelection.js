import { computed, onUnmounted, reactive, ref, toRef, unref, watch } from 'vue'

export const useRowSelection = (
  props,
  { finalRowState, rowStateMap, getRowKey }
) => {
  // const rowSelection = toRef(props, 'rowSelection')

  const customRowSelection = props.rowSelection || {}
  getRowKey = unref(getRowKey)

  const tryFunction = (fn = () => ({}), ...args) => {
    try {
      return fn(...args)
    } catch (e) {
      console.error(e)
      return {}
    }
  }

  let dataMap = null

  const createDataMap = (list, dataMap) => {
    dataMap = dataMap || {}
    for (let i = 0; i < list.length; i++) {
      const item = list[i]
      dataMap[getRowKey(item)] = item
      if (item.children) {
        createDataMap(item.children, dataMap)
      }
    }
    return dataMap
  }

  const rowSelection = reactive({
    selectedRowKeys: (customRowSelection.selectedRowKeys || []).concat(),
    selectedRowKeysMap: computed(() => {
      const result = rowSelection.selectedRowKeys.reduce(
        (t, n) => ((t[n] = 1), t),
        {}
      )
      return result
    }),
    selectedRows: (customRowSelection.selectedRows || []).concat(),
    type: customRowSelection.type || 'checkbox',
    // isSelectAll: false,
    onChange: function (val) {
      rowSelection.selectedRowKeys = val

      if (customRowSelection.onChange) {
        dataMap = dataMap || createDataMap(props.dataSource)

        const selectedRows = val.map((key) => dataMap[key])

        rowSelection.selectedRowKeys = selectedRows

        tryFunction(customRowSelection.onChange, val, selectedRows)
      }
    },
    getCheckboxProps: (record = {}) => {
      return tryFunction(customRowSelection.getCheckboxProps, record)
    },
    // columnWidth: '48px',
    onSelect(record, selected, preSelectedRowKeys, nativeEvent) {
      if (customRowSelection.onSelect) {
        dataMap = dataMap || createDataMap(props.dataSource)

        const selectedRows = preSelectedRowKeys.map((key) => dataMap[key])
        customRowSelection.onSelect(record, selected, selectedRows, nativeEvent)
      }
    },
    onSelectAll(selected, preSelectedRowKeys) {
      if (customRowSelection.onSelectAll) {
        dataMap = dataMap || createDataMap(props.dataSource)

        const preSelectedRows = preSelectedRowKeys.map((key) => dataMap[key])
        let changeRows

        changeRows = Object.keys(dataMap)
          .filter((key) => {
            const bo = preSelectedRowKeys.includes(key)
            return selected ? !bo : bo
          })
          .map((key) => dataMap[key])

        customRowSelection.onSelectAll(selected, preSelectedRows, changeRows)
      }
    },
  })

  // 同步两个rowSelection,避免数据不一致
  watch(() => customRowSelection, () => {
    rowSelection.selectedRows = customRowSelection.selectedRows || []
    rowSelection.selectedRowKeys = customRowSelection.selectedRowKeys || []
  }, {deep: true})

  if (import.meta.env.MODE === 'development') {
    for (let i in customRowSelection) {
      if (!Object.prototype.hasOwnProperty.call(rowSelection, i)) {
        console.warn(`${i} is not exist in rowSelection`)
      }
    }
  }
  const getAllRowKeys = () => {
    return Object.keys(rowStateMap.value)
  }

  const clearSelect = () => {
    rowSelection.selectedRowKeys = []
  }

  onUnmounted(() => {
    dataMap = null
  })
  return {
    rowSelection,
    getAllRowKeys,
    clearSelect,
  }
}
