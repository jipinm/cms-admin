<template>
  <div class="p-table-body ant-table-body">
    <!-- {{ xVirtual }} -->
    <!-- {{ rowPosition }} -->
    <div class="p-table__wrapper" ref="tableWrapperRef">
      <template v-if="dataSource.length">
        <template v-for="state in finalColumnState" :key="state.fixed">
          <div
            :class="[
              `p-table__wrapper-${state.fixed}`,
              `${atLeft ? 'scroll-at-left' : ''}`,
              `${atRight ? 'scroll-at-right' : ''}`
            ]"
            :style="getWrapperStyle(state)"
          >
            <template v-for="(row, rowIndex) in dataSource" :key="rowKey = getRowKey(row)">
              <BodyRow
                :state="state"
                :rowState="rowState = rowStateMap[rowKey]"
                :class="{ 'is-hover': hoverDataIndex === rowKey }"
                :rowKey="rowKey"
                :rootRowIndex="rowIndex"
                :row="row"
                :xVirtual="xVirtual"
                :wrapper-width="totalWidth"
                :style="getRowStyle(state, rowState)"
              ></BodyRow>
            </template>
          </div>
        </template>
      </template>
      <template v-else>
        <div class="p-table-empty">
          <template v-if="tableSlots.empty">
            <component :is="tableSlots.empty" />
          </template>
          <template v-else>
            <a-empty :description="emptyText" />
          </template>
        </div>
        <div :style="emptyContainerStyle"></div>
      </template>
    </div>
  </div>
</template>

<script setup>
  import { theme } from 'ant-design-vue'

  import BodyRow from './BodyRow.vue'
  import { useInjectTable } from '../context/TableContext'

  import { useScroll } from '../hooks/useScroll'
  import { useVirtual } from '../hooks/useVirtual'
  import { useTooltips } from '../hooks/useTooltips'
  import { useShowFirstTooltip } from '../hooks/useShowFristTooltip'

  import { useRangeSelect } from '../hooks/useRangeSelect'
  import useShadowCalc from '../hooks/useShadowCalc'
  import { computed, inject, onMounted, onUnmounted, provide, ref, watch } from 'vue'

  const props = defineProps({
    dataSource: {
      type: Array,
      default: () => []
    },
    xVirtual: {
      type: Boolean,
      default: true
    },
    dbClickSelect: {
      type: Boolean,
      default: true
    },
    cellHeight: {
      type: Number,
      default: 46
    }
  })

  const emit = defineEmits(['click'])

  const { useToken } = theme
  const { token } = useToken()

  const emptyText = inject('emptyText')

  const {
    finalColumnState,
    rowStateMap,
    lastRowIndex,
    tableProps,
    getRowKey,
    tableKey,
    getColumnByIndex,
    eventBus,
    tableSlots
  } = useInjectTable()

  // const totalWidth = computed(() => {
  //   return finalColumnState.value.reduce((t, n) => (t += n.width), 0)
  // })

  const totalWidth = ref(0)

  const getWrapperStyle = (state) => {
    let width = state.width
    if (state.fixed === 'right') width += 1
    return {
      width: `${width}px`,
      height: `${tableProps['bodyCellHeight'] * (lastRowIndex.value + 1)}px`
    }
  }

  const rowStateList = computed(() => {
    return Object.values(rowStateMap.value).sort((a, b) => a.rowIndex - b.rowIndex)
  })

  const getRowStyle = (state, isDefaultRow) => {
    const bodyCellHeight = tableProps['bodyCellHeight'] || {}
    const list = rowStateList.value.slice(0, rowPosition.start)
    return {
      width: state.width + 'px',
      height: bodyCellHeight + 'px',
      position: 'relative',
      transform: `translate3d(0, ${list.reduce((t, n) => (t += n.height + (n.expandedRowStatus ? n.expandedRowHeight || 0 : 0)), 0)}px, 0)`,
      '--select-bg': token.value.colorPrimaryBg,
      '--select-hover-bg': token.value.colorPrimaryBgHover
      // left: 0,
      // top: 0
    }
  }

  const tableWrapperRef = ref()

  const { scrollPos } = useScroll(
    tableKey,
    tableWrapperRef,
    ({ scrollLeft, scrollTop }) => {
      return { scrollLeft, scrollTop }
    },
    ({ scrollLeft, scrollTop }) => {
      tableWrapperRef.value.scrollTo(scrollLeft, scrollTop)
    }
  )
  const emptyContainerStyle = computed(() => {
    const width = finalColumnState.value.reduce((t, n) => (t += n.width), 0)
    return {
      width: width + 'px'
    }
  })

  const { atLeft, atRight } = useShadowCalc(tableWrapperRef, scrollPos)

  const useRowHover = (tableWrapperRef) => {
    const hoverDataIndex = ref(null)

    const getTarget = (target) => {
      let _target = target
      while (_target) {
        if (_target?.classList?.contains('p-table-row')) {
          return _target
        }
        _target = _target.parentNode
        if (_target === tableWrapperRef.value) {
          return null
        }
      }
      return null
    }
    const onMouseOverEvent = (e) => {
      const target = getTarget(e.target)
      if (target && target.classList.contains('p-table-row')) {
        hoverDataIndex.value = target.dataset.key
      }
    }

    const onMouseOutEvent = (e) => {
      hoverDataIndex.value = null
    }

    const onResize = () => {
      const { width } = tableWrapperRef.value.getBoundingClientRect()
      totalWidth.value = width
    }
    onMounted(() => {
      tableWrapperRef.value.addEventListener('mouseover', onMouseOverEvent)
      tableWrapperRef.value.addEventListener('mouseout', onMouseOutEvent)

      window.addEventListener('resize', onResize)

      onResize()
    })

    onUnmounted(() => {
      tableWrapperRef.value?.removeEventListener('mouseenter', onMouseOverEvent)
      tableWrapperRef.value?.removeEventListener('mouseout', onMouseOutEvent)
      tableWrapperRef.value = null
      window.removeEventListener('resize', onResize)
    })

    return {
      hoverDataIndex
    }
  }

  const { hoverDataIndex } = useRowHover(tableWrapperRef)

  const { rowPosition, colPosition } = useVirtual(
    tableKey,
    tableWrapperRef,
    scrollPos,
    tableProps,
    finalColumnState,
    rowStateMap,
    async () => {
      // tableWrapperRef.value.scrollTo(0, 0)
    }
  )

  useTooltips({
    container: tableWrapperRef,
    getTarget: (target) => {
      let result = { matched: false }
      if (target.classList?.contains('is-ellipsis')) {
        // const dataset = target.dataset || {}

        // if (dataset.ellipsis === 'true') {
        //   result = {
        //     matched: true,
        //     result: target
        //   }
        // }
        const innerCell = target.querySelector('.p-table-cell__inner')
        const innerItem = innerCell.children[0]
        if (innerItem.offsetWidth > innerCell.offsetWidth) {
          result = {
            matched: true,
            result: target
          }
        }
      } else if (target.classList?.contains('form-table-validate-item')) {
        const errorText = Array.from(
          target.querySelectorAll('.ant-form-item-explain-error')
        ).reduce((pre, cur) => pre + cur.textContent + '\n', '')
        result = {
          matched: errorText ? true : false,
          result: target.parentNode.parentNode,
          type: 'form-item',
          text: errorText
        }
      }
      return result
    }
  })

  const { show, hide } = useShowFirstTooltip({
    container: tableWrapperRef
  })

  const {
    getCellClassName,
    onRangeSelectCopy,
    clearAllSelectedRange,
    appendCellToSelectedRange,
    resetTimes
  } = useRangeSelect({
    container: tableWrapperRef,
    getTarget: (target) => {
      let result = { matched: false }
      if (target.classList?.contains('p-table-cell')) {
        const dataset = target.dataset || {}
        if (
          !['p-table-row-selection', 'p-table-row-expand', 'operations'].includes(dataset.dataIndex)
        ) {
          result = {
            matched: true,
            result: target
          }
        }
      }
      return result
    },
    getDataSource: () => props.dataSource,
    getColumnByIndex,
    emit,
    dbClickSelect: props.dbClickSelect
  })

  const onColumnAllSelectAndCopy = (columnState) => {
    clearAllSelectedRange()
    appendCellToSelectedRange({
      columnIndex: columnState.columnIndex,
      rowIndexStart: 0,
      rowIndexEnd: props.dataSource.length - 1
    })
    onRangeSelectCopy()
  }

  eventBus.on('onColumnAllSelectAndCopy', onColumnAllSelectAndCopy)

  watch(
    () => props.dataSource,
    () => {
      clearAllSelectedRange()
    }
  )
  watch(
    () => finalColumnState.value,
    () => {
      clearAllSelectedRange()
    }
  )

  provide('getCellClassName', getCellClassName)
  provide('rowPosition', rowPosition)
  provide('colPosition', colPosition)

  defineExpose({
    getTableBodyContainer: () => {
      return tableWrapperRef.value
    },
    resetTimes,
    showValidateTooltip: show,
    hideValidateTooltip: hide
  })
</script>
