<template>
  <div
    :class="[
      'p-table',
      {
        'is-bordered': bordered,
        'is-empty': !dataSource.length,
      },
    ]"
    :style="`--table-body-height:${scroll.y}px;${theme}`"
  >
    <!-- {{ rowClassName }} -->
    <Header
      @sorterChange="(sorter) => $emit('change', sorter)"
      @filter="(query) => $emit('filter', query)"
      :noFilter="noFilter"
    >
    </Header>
    <!-- {{rowSelection2}} -->
    <!-- <br> -->
    <!-- {{rowSelection}} -->
    <Body
      :data-source="dataSource"
      ref="bodyRef"
      @rowDbclick="(index) => emits('rowDbclick', index)"
      :xVirtual="xVirtual"
      :dbClickSelect="dbClickSelect"
    ></Body>
    <Summary v-if="hasSummary"></Summary>
    <a-spin :spinning="loading" size="large"></a-spin>
  </div>
</template>

<script setup>
import {
  computed,
  nextTick,
  onActivated,
  onMounted,
  onUnmounted,
  ref,
  useSlots,
  watch,
} from 'vue'
import Header from './Header'
import Body from './Body'
import Summary from './Summary'

import { useRows } from './hooks/useRows'
import { useColumns } from './hooks/useColumns'
import { useRowSelection } from './hooks/useRowSelection'
import { useEventBus } from './hooks/useEventBus'
import { useTheme } from './hooks/useTheme'

import { useProvideTable } from './context/TableContext'

import {
  getTargetScrollBarSize,
  getLevelScrollSize,
} from './utils/getScrollSize'

const props = defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
  dataSource: {
    type: Array,
    default: () => [],
    required: true,
  },
  columns: {
    type: Array,
    default: () => [],
    required: true,
  },
  bodyCellHeight: {
    type: Number,
    default: 46,
  },
  headerCellHeight: {
    type: Number,
    default: 44,
  },
  rowSelection: {
    type: Object,
    default: null,
  },
  rowKey: {
    type: [String, Function],
    default: 'id',
  },
  bordered: {
    type: Boolean,
    default: false,
  },
  tableKey: {
    default: () => `${Math.random()}`.slice(2),
  },
  childrenColumnName: {
    // todo
    type: String,
    default: 'children',
  },
  defaultExpandedRowKeys: {
    type: Array,
    default: () => [],
  },
  scroll: {
    type: Object,
    default: () => ({ y: 400 }),
  },
  seq: {
    type: Boolean,
    default: false,
  },
  getIndex: {},
  rowClassName: {
    type: Function,
    default: () => '',
  },
  getRecordIndex: {
    type: Function,
    default: () => 1,
  },
  pageObj: {},
  xVirtual: {
    type: Boolean,
    default: true,
  },
  tableScroll: {
    type: Boolean,
    default: true,
  },
  hasSummary: {
    type: Boolean,
    default: false,
  },
  dbClickSelect: {
    type: Boolean,
    default: true,
  },
  noFilter: {
    type: Boolean,
    default: true,
  },
})

const emits = defineEmits(['change', 'resizeColumn'])

const tableSlots = useSlots()

const myTableKey =
  typeof props.tableKey === 'function' ? props.tableKey() : props.tableKey

const getRowKey = computed(() => {
  return typeof props.rowKey === 'function'
    ? props.rowKey
    : (record) => record && record[props.rowKey]
})

const { finalColumnState, columnsMap, onColumnStatesChange, getColumnByIndex } =
  useColumns({
    props,
    slots: tableSlots,
    // getRowKey
  })

const { finalRowState, rowStateMap, onRowStateChange, lastRowIndex } = useRows(
  props,
  {
    getRowKey,
  }
)

const { rowSelection: rowSelection2, getAllRowKeys } = useRowSelection(props, {
  finalRowState,
  rowStateMap,
  getRowKey,
})

const { theme } = useTheme()

const bodyRef = ref()
const bodyScrollbarSize = ref({})
const wrapperScrollbarSize = ref({})
let observer = null
observer = new MutationObserver((list) => {
  wrapperScrollbarSize.value = getLevelScrollSize(
    bodyRef.value?.getTableBodyContainer()
  )
})

const updateScrollWidth = async () => {
  await nextTick()
  setTimeout(() => {
    bodyScrollbarSize.value = getTargetScrollBarSize(
      bodyRef.value?.getTableBodyContainer()
    )
  })
}

watch(
  () => [
    props.dataSource,
    rowStateMap.value,
    props.tableScroll,
    props.bodyCellHeight,
  ],
  updateScrollWidth,
  {
    immediate: true,
    deep: true,
  }
)
onActivated(() => {
  updateScrollWidth()
})

useProvideTable({
  finalRowState,
  rowStateMap,
  onRowStateChange,
  lastRowIndex,
  finalColumnState,
  columnsMap,
  getColumns: () => props.columns,
  getDataSource: () => props.dataSource,
  tableProps: props,
  tableSlots,
  getRowKey,
  getColumnByIndex,
  onColumnStatesChange,
  tableEmits: emits,
  tableKey: myTableKey,
  eventBus: useEventBus(),
  rowClassName: props.rowClassName,
  rowSelection: rowSelection2,
  getAllRowKeys,
  bodyScrollbarSize,
  getRecordIndex: props.getRecordIndex,
  pageObj: props.pageObj,
})

defineExpose({
  getTableBodyContainer: () => bodyRef.value.getTableBodyContainer(),
  wrapperScrollbarSize,
  resetTimes: () => bodyRef.value.resetTimes(),
  showValidateTooltip: () => bodyRef.value.showValidateTooltip(),
  hideValidateTooltip: () => bodyRef.value.hideValidateTooltip(),
})

onMounted(() => {
  observer.observe(document.body, {
    attributes: true,
    subtree: true,
    childList: true,
  })
  window.addEventListener('resize', updateScrollWidth)
})

onUnmounted(() => {
  observer.disconnect()
  window.removeEventListener('resize', updateScrollWidth)
})
</script>

<style lang="scss">
.p-table {
  --border-color: var(--color-border-secondary);
  --drag-handle-color: var(--color-border);
  --bg-color-secondary: #fafafa;
  --color-primary: var(--color-primary-bg);
  --color-primary-light3: var(--color-primary-bg-hover);

  transform: translate3d(0, 0, 0);
  position: relative;
  border: 1px solid var(--border-color);

  .p-table-header,
  .p-table-summary {
    position: sticky;
    top: 0;
    z-index: 9;

    border-bottom: 1px solid var(--border-color);

    ::-webkit-scrollbar {
      width: 0;
      height: 0;
    }

    .p-table__wrapper {
      width: 100%;
      overflow-x: hidden;
      overflow-y: hidden;
      background-color: var(--bg-color-secondary);
    }

    .p-table-cell {
      background-color: var(--bg-color-secondary);

      &::after {
        content: '';
        position: absolute;
        right: 0;
        top: 16px;
        bottom: 16px;
        width: 1px;
        background: var(--drag-handle-color);
      }
    }
  }

  .p-table-summary .p-table-cell::after {
    display: none;
  }

  .p-table-body {
    height: var(--table-body-height);

    .p-table__wrapper {
      width: 100%;
      height: 100%;
      overflow: auto;
    }

    .p-table-row {
      border-bottom: 1px solid var(--border-color);
      overflow: hidden;
      min-width: none;
      min-width: 100%;

      &.is-hover,
      &.is-even {
        background: var(--bg-color-secondary);

        .p-table-cell {
          background: var(--bg-color-secondary);
        }
      }
    }

    .p-table__wrapper-left,
    .p-table__wrapper-right {
      .p-table-cell {
        background: inherit;
      }
    }
  }

  .p-table__wrapper {
    display: flex;
    flex-direction: row;
    position: relative;
  }

  .p-table__wrapper-left,
  .p-table__wrapper-right {
    flex-shrink: 0;
    position: sticky;
    z-index: 8;
  }

  .p-table__wrapper-static {
    // min-width: 100%;
    position: relative;
    flex-grow: 1;
  }

  :where(.p-table__wrapper-left .p-table-row) {
    background: #fff;
  }
  :where(.p-table__wrapper-right .p-table-row) {
    background: #fff;
  }
  :where(.p-table__wrapper-right) {
    background-color: var(--bg-color-secondary);
  }
  .p-table__wrapper-left {
    left: 0;
    z-index: 10;
    :where(.p-table-row) {
      box-shadow: 8px 0 8px -1px rgba(5, 5, 5, 0.06);
      // background: #fff;
    }
    &.scroll-at-left :where(.p-table-row) {
      box-shadow: none;
    }
  }

  .p-table__wrapper-right {
    right: 0;
    :where(.p-table-row) {
      box-shadow: -8px 0 8px -1px rgba(5, 5, 5, 0.06);
      // background: #fff;
    }
    &.scroll-at-right :where(.p-table-row) {
      box-shadow: none;
    }
  }

  .p-table-cell {
    display: inline-flex;
    align-items: center;
    box-sizing: border-box;
    padding: 0 8px;
    background: inherit;
  }
  .p-table-expandedrow {
    padding: 8px;
  }

  .p-table__wrapper-right {
    .p-table-cell {
      padding: 0 16px;
    }
  }

  &.is-bordered {
    .p-table-cell {
      border-right: 1px solid var(--border-color);

      &:last-child {
        border-right: none;
      }
    }
  }

  .p-table-empty {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    position: sticky;
    left: 0;
  }

  &.is-empty {
    .p-table-body {
      .p-table__wrapper {
        display: block;
      }
    }
  }
  > .ant-spin {
    position: absolute;
    inset: 0;
    background-color: rgba(255, 255, 255, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    pointer-events: none;
  }
}
</style>
