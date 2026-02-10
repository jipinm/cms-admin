<template>
  <div
    :class="[
      'p-table-cell',
      'ant-table-cell',
      'p-table-body-cell',
      ,
      {
        'is-ellipsis': column.ellipsis,
        [`p-table-body-cell-indent-${rowState.level}`]:
          state.isFirstColumn && state.showChildExpandPlaceholder
      },
      getClassName(index, state.columnIndex)
    ]"
    :style="getCellStyle(state)"
    v-bind="customCell"
  >
    <div class="p-table-cell__inner" ref="innerRef">
      <span
        :class="[
          'p-table-row-expand-icon',
          {
            'p-table-row-expand-icon-expanded': rowState.expandChildren,
            'p-table-row-expand-icon-collapsed': !rowState.expandChildren
          }
        ]"
        v-if="state.showChildExpandPlaceholder && rowState.children?.length"
        @click="handleShowChildExpand"
        @mousedown="stopPropagation"
        @mouseup="stopPropagation"
      >
      </span>

      <span
        :class="[
          'p-table-row-expand-icon',
          {
            'p-table-row-expand-icon-expanded': rowState.expandedRowStatus,
            'p-table-row-expand-icon-collapsed': !rowState.expandedRowStatus
          }
        ]"
        v-if="state.showExpandedRowRenderPlaceholder"
        @click="handleShowExpandedRowRender"
        @mousedown="stopPropagation"
        @mouseup="stopPropagation"
      >
      </span>

      <!-- todo 此处的渲染特别耗性能 -->
      <template v-if="column.dataIndex === ROW_SELECTION_KEY">
        <Selection :rowKey="rowKey" :row="row"></Selection>
      </template>
      <template v-else-if="column.dataIndex === CELL_SEQ_KEY">
        {{ getIndex(index, rootRowIndex, row) }}
      </template>
      <template v-else-if="tableSlots.bodyCell">
        <component
          :is="tableSlots.bodyCell"
          :record="row"
          :column="column"
          :index="index"
          :text="row[column.dataIndex]"
        >
        </component>
      </template>
      <template v-else>
        <span>{{ row[column.dataIndex] }}</span>
      </template>
      <!-- {{ row[column.dataIndex] }} -->
    </div>
  </div>
</template>

<script setup>
  import { computed, onMounted, onUnmounted, ref } from 'vue'
  import { useInjectTable } from '../context/TableContext'

  import { ROW_SELECTION_KEY, CELL_SEQ_KEY } from '../const'
  import { theme } from 'ant-design-vue'
  const { useToken } = theme
  const { token } = useToken()

  import Selection from '../Cell/Selection'

  const props = defineProps({
    state: {
      type: Object,
      default: () => ({})
    },
    rowState: {
      type: Object,
      default: () => ({})
    },
    row: {
      type: Object,
      default: () => ({})
    },
    column: {
      type: Object,
      default: () => ({})
    },
    index: {
      type: Number,
      default: 0
    },
    rootRowIndex: {},
    rowKey: {},
    getClassName: {
      type: Function,
      default: () => {}
    },
    cellInnerHeight: {}
  })

  const { tableSlots, columnsMap, tableProps, onRowStateChange, getRecordIndex, pageObj } =
    useInjectTable()

  const column = computed(() => {
    return columnsMap.value[props.state.dataIndex]
  })

  const getIndex = (index, rootRowIndex, row) => {
    const _getIndex = getRecordIndex
    try {
      // row[CELL_SEQ_KEY] = _getIndex(row, index, pageObj)
      return _getIndex(row, index, pageObj)
    } catch (e) {
      // row[CELL_SEQ_KEY] = index === rootRowIndex ? rootRowIndex + 1 : ''
      return index === rootRowIndex ? rootRowIndex + 1 : ''
    }
  }
  const getCellStyle = (state) => {
    return {
      width: state.width + 'px',
      height: props.cellInnerHeight + 'px',
      left: state.left + 'px',
      position: 'absolute',
      '--color-primary-bg-hover': token.value.colorPrimaryBgHover,
      '--color-primary': token.value.colorPrimary
    }
  }

  const customCell = computed(() => {
    const getTableCellProp =
      typeof tableProps.customCell === 'function'
        ? tableProps.customCell({
            record: props.row,
            rowIndex: props.index,
            column: props.column
          })
        : () => tableProps.customCell

    const columnCustomCell = props.column.customCell
    const getColumnCellProp =
      typeof columnCustomCell === 'function'
        ? columnCustomCell(props.row, props.index, props.column)
        : () => columnCustomCell

    return {
      ...getTableCellProp(),
      ...getColumnCellProp(),
      // 'data-ellipsis': ellipsis.value,
      'data-key': props.rowKey,
      'data-data-index': props.column.dataIndex,
      'data-row-index': props.index,
      'data-column-index': props.state.columnIndex
    }
  })

  // 计算实际内容是否溢出
  // const ellipsis = ref(false)
  // const innerRef = ref()
  // onMounted(() => {
  //   const innerChild = innerRef.value.children[0]
  //   const { width: outWidth } = innerRef.value?.getBoundingClientRect() || {}
  //   const { width: innerWidth } = innerChild?.getBoundingClientRect() || {}
  //   ellipsis.value = innerWidth > outWidth
  // })

  onUnmounted(() => {
    // innerRef.value = null
    // 需要清除ref引用
    if (props.column.hasRef === true) {
      props.column.ref[props.rowKey] = null
    }
  })

  const stopPropagation = (e) => e.stopPropagation()
  const handleShowChildExpand = (e) => {
    e.stopPropagation()
    onRowStateChange(props.rowState, {
      expandChildren: !props.rowState.expandChildren
    })
  }

  const handleShowExpandedRowRender = (e) => {
    e.stopPropagation()
    onRowStateChange(props.rowState, {
      expandedRowStatus: !props.rowState.expandedRowStatus
    })
  }
</script>

<style lang="scss">
  .p-table-cell {
    &.is-ellipsis {
      .p-table-cell__inner {
        width: 100%;
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
      }
    }

    user-select: none;
    &.p-table-cell-range-selected {
      background-color: var(--color-primary-bg-hover) !important;
    }
    &.p-table-cell-range-selected-top {
      border-top: 1px solid var(--color-primary) !important;
    }
    &.p-table-cell-range-selected-bottom {
      border-bottom: 1px solid var(--color-primary) !important;
    }
    &.p-table-cell-range-selected-left {
      border-left: 1px solid var(--color-primary) !important;
    }
    &.p-table-cell-range-selected-right {
      border-right: 1px solid var(--color-primary) !important;
    }

    @for $i from 0 through 10 {
      &.p-table-body-cell-indent-#{$i} {
        text-indent: $i * 16px !important;
      }
    }

    .p-table-row-expand-icon {
      display: inline-block;
      text-decoration: none;
      outline: none;
      cursor: pointer;
      transition: all 0.3s;
      position: relative;
      // float: left;
      box-sizing: border-box;
      width: 17px;
      height: 17px;
      padding: 0;
      line-height: 17px;
      background: #ffffff;
      border: 1px solid var(--border-color);
      border-radius: 6px;
      transform: scale(0.9411764705882353);
      user-select: none;

      // margin-top: 2.5px;
      transform: translateY(4px);
      margin-inline-end: 8px;

      &::before,
      &::after {
        position: absolute;
        background: currentcolor;
        transition: transform 0.3s ease-out;
        content: '';
      }
      &::before {
        top: 7px;
        inset-inline-end: 3px;
        inset-inline-start: 3px;
        height: 1px;
      }
      &::after {
        top: 3px;
        bottom: 3px;
        inset-inline-start: 7px;
        width: 1px;
        transform: rotate(90deg);
      }
    }
    .p-table-row-expand-icon-expanded {
      &::before {
      }
      &::after {
      }
    }
    .p-table-row-expand-icon-collapsed {
      &::before {
        transform: rotate(-180deg);
      }
      &::after {
        transform: rotate(0deg);
      }
    }
  }
</style>
