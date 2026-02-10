import { computed, onMounted, onUnmounted, reactive, ref, watch, watchEffect } from 'vue'

export const rowPositionGroup = reactive({
  // start: 0,
  // end: 0
})

export const colPositionGroup = reactive({
  // start: 0,
  // end: 0
})

export const getRowPosition = (tableKey) => {
  return rowPositionGroup[tableKey]
}

export const getColPosition = (tableKey) => {
  return colPositionGroup[tableKey]
}

// todo  rowPosition 在多表的情况下 存在多个 需要给单个表格设置tableKey，分别取值
export const useVirtual = (
  tableKey,
  tableWrapperRef,
  scrollPos,
  tableProps,
  finalColumnState,
  rowStateMap,
  callback = () => {}
) => {
  watch(
    () => tableProps.dataSource,
    () => {
      callback()
    }
  )

  const rowPosition = reactive({
    start: 0,
    end: 0
  })

  const colPosition = reactive({
    start: 0,
    end: 0
  })

  const tableWrapperSize = reactive({
    width: 0,
    height: 0
  })

  const cellHeight = computed(() => tableProps.bodyCellHeight)

  const fixedLeftWidth = computed(() => {
    const { width = 0 } = finalColumnState.value.find((v) => v.fixed === 'left') || {}
    return width
  })

  const fixedRightWidth = computed(() => {
    const { width = 0 } = finalColumnState.value.find((v) => v.fixed === 'right') || {}
    return width
  })

  const matchedColumnState = computed(() => {
    const { list = [] } = finalColumnState.value.find((v) => v.fixed === 'static') || {}
    return list
  })

  watch(
    () => [fixedLeftWidth.value, fixedRightWidth.value, cellHeight.value],
    () => {
      const { width, height } = tableWrapperRef.value?.getBoundingClientRect() || {}

      tableWrapperSize.width = width - fixedRightWidth.value - fixedLeftWidth.value
      tableWrapperSize.height = height
    }
  )

  const observeContainer = (elRef) => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect

      tableWrapperSize.width = width - fixedRightWidth.value - fixedLeftWidth.value
      tableWrapperSize.height = height
    })
    observer.observe(elRef.value)
    return observer
  }
  let observer
  onMounted(() => {
    observer = observeContainer(tableWrapperRef)
  })

  onUnmounted(() => {
    observer.disconnect()
    rowPositionGroup[tableKey] = null
  })

  const rowStateList = computed(() => {
    let indexHeight = 0
    console.time('rowStateList')
    const list = Object.values(rowStateMap.value)
      .sort((a, b) => a.rowIndex - b.rowIndex)
      .map((item) => {
        const offsetTop = indexHeight
        const offsetHeight =
          item.height + (item.expandedRowStatus ? item.expandedRowHeight || 0 : 0)
        indexHeight += offsetHeight

        return {
          offsetTop,
          offsetHeight,
          ...item
        }
      })
    console.timeEnd('rowStateList')
    return list
  })

  const hasExpandedRow = computed(() => {
    return Object.values(rowStateMap.value).some((item) => item.expandedRowStatus)
  })

  watchEffect(
    () => {
      const { width: tableWidth, height: tableHeight } = tableWrapperSize

      if (tableWidth === 0 || tableHeight === 0) {
        if (tableWidth === 0) {
          colPosition.start = 0
          colPosition.end = 0
        } else {
          rowPosition.start = 0
          rowPosition.end = 0
        }

        return
      }
      const { scrollTop, scrollLeft } = scrollPos.value
      // 处理上下滚动，更新行的位置
      let startRowIndex = Math.floor(scrollTop / cellHeight.value)

      const oneScreenCount = Math.ceil(tableHeight / cellHeight.value)
      let endRowIndex = startRowIndex + oneScreenCount

      if (hasExpandedRow.value) {
        console.time('scroll')
        while (startRowIndex) {
          const item = rowStateList.value[startRowIndex]
          if (item.offsetTop <= scrollTop && item.offsetTop + item.offsetHeight > scrollTop) {
            break
          }
          startRowIndex -= 1
        }
        const scrollBottom = scrollTop + tableHeight

        while (endRowIndex > startRowIndex) {
          const item = rowStateList.value[endRowIndex]

          if (
            item.offsetTop <= scrollBottom &&
            item.offsetTop + item.offsetHeight >= scrollBottom
          ) {
            break
          }
          endRowIndex -= 1
        }
        console.timeEnd('scroll')
      }

      // for (let j = 0; j < rowStateList.value.length; j++) {
      //   const item = rowStateList.value[j]
      //   const height = item.height + (item.expandedRowStatus ? item.expandedRowHeight : 0)
      //   if (indexHeight <= scrollTop && indexHeight + height > scrollTop) {
      //     startRowIndex = j
      //     break
      //   }
      //   indexHeight += height
      // }
      // const scrollBottom = scrollTop + tableHeight

      // for (let j = startRowIndex; j < startRowIndex + oneScreenCount; j++) {
      //   const item = rowStateList.value[j] || {}

      //   const height = item.height + (item.expandedRowStatus ? item.expandedRowHeight || 0 : 0)

      //   if (indexHeight <= scrollBottom && indexHeight + height >= scrollBottom) {
      //     endRowIndex = j
      //     break
      //   }

      //   indexHeight += height
      // }

      rowPosition.start = startRowIndex
      rowPosition.end = endRowIndex <= startRowIndex ? startRowIndex + oneScreenCount : endRowIndex

      // console.log('🚀 ~ startRowIndex:', startRowIndex, endRowIndex)

      const screenLeft = scrollLeft
      const screenRight = scrollLeft + tableWidth

      // 计算列 起止

      for (let i = 0, l = matchedColumnState.value.length; i < l; i++) {
        const { left, width } = matchedColumnState.value[i]
        if (left <= screenLeft && left + width >= screenLeft) {
          colPosition.start = i
          continue
        }

        if (left <= screenRight && left + width >= screenRight) {
          colPosition.end = i
          break
        }

        if (i === l - 1) colPosition.end = i
      }
      colPosition.end =
        colPosition.end === 0 ? matchedColumnState.value.length - 1 : colPosition.end
      rowPositionGroup[tableKey] = rowPosition
      colPositionGroup[tableKey] = colPosition
    },
    {
      immediate: true
    }
  )

  return {
    rowPosition,
    colPosition
  }
}
