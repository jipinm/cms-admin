<template>
  <template v-if="rowState.rowIndex >= rowPosition.start && rowState.rowIndex <= rowPosition.end">
    <div
      :class="[
        'p-table-row p-table-body-row',
        `p-table-row-level-${rowState.level}`,
        {
          ...getRowClassName(row, rowState.rowIndex),
          'is-selected': isSelected
        },
        getRowClassName(row, rowState.rowIndex)
      ]"
      :style="style"
      :data-key="rowKey"
    >
      <!-- {{ Object.keys(tableProps) }} -->
      <template v-for="(stateItem, sItemIndex) in state.list" :key="stateItem.dataIndex">
        <template v-if="calcShow(sItemIndex)">
          <BodyCell
            :state="stateItem"
            :rowState="rowState"
            :row="row"
            :rootRowIndex="rootRowIndex"
            :column="columnsMap[stateItem.dataIndex]"
            :index="rowState.rowIndex"
            :rowKey="rowKey"
            :getClassName="getCellClassName"
            :cellInnerHeight="cellInnerHeight"
          ></BodyCell>
        </template>
      </template>
    </div>
    <template v-if="rowState.expandedRowStatus">
      <BodyExpandedRow
        :state="state"
        :rowState="rowState"
        :row="row"
        :rootRowIndex="rootRowIndex"
        :index="rowState.rowIndex"
        :rowKey="rowKey"
        :width="wrapperWidth"
        :style="style"
      >
      </BodyExpandedRow>
    </template>
  </template>

  <template v-if="row.children && row.children.length && rowState.expandChildren">
    <template v-for="subRow in row.children" :key="subRowKey = getRowKey(subRow)">
      <BodyRow
        :state="state"
        :row="subRow"
        :rowKey="subRowKey"
        :rowState="rowStateMap[subRowKey]"
      ></BodyRow>
    </template>
  </template>
</template>

<script setup>
  import { computed, inject, provide } from 'vue'

  import { useInjectTable } from '../context/TableContext'

  import BodyExpandedRow from './BodyExpandedRow.vue'

  defineOptions({
    name: 'BodyRow'
  })

  import BodyCell from './BodyCell.vue'

  const props = defineProps({
    state: {},
    rowState: {},
    row: {
      type: Object,
      default: () => {}
    },
    rootRowIndex: {}, // 根基
    rowKey: {},
    xVirtual: {
      type: Boolean,
      default: true
    },
    wrapperWidth: {
      type: Number,
      default: 0
    },
    style: {
      type: Object,
      default: () => ({})
    }
  })

  const { tableProps, columnsMap, getRowKey, rowStateMap, rowClassName, rowSelection, tableSlots } =
    useInjectTable()

  const isSelected = computed(() => {
    const selectedRowKeysMap = rowSelection.selectedRowKeysMap || {}

    // if (props.group === 'header') {
    //   return (
    //     childrenRowKeys.value.length && childrenRowKeys.value.every((v) => selectedRowKeysMap[v])
    //   )
    // }
    return !!selectedRowKeysMap[props.rowKey]
  })

  // provide('isSelected', isSelected)

  const rowPosition = inject('rowPosition')
  const colPosition = inject('colPosition')
  const getCellClassName = inject('getCellClassName')

  // const getRowStyle = (state, index) => {
  //   const bodyCellHeight = tableProps['bodyCellHeight'] || {}
  //   return {
  //     width: state.width + 'px',
  //     height: bodyCellHeight + 'px',
  //     position: 'relative',
  //     transform: `translate3d(0, ${rowPosition.start * bodyCellHeight}px, 0)`,
  //     '--select-bg': token.value.colorPrimaryBg,
  //     '--select-hover-bg': token.value.colorPrimaryBgHover
  //     // left: 0,
  //     // top: 0
  //   }
  // }

  const calcShow = (sItemIndex) => {
    if (props.xVirtual === false) return true
    return props.state.fixed === 'static'
      ? sItemIndex >= colPosition.start - 2 && sItemIndex <= colPosition.end + 2
      : true
  }

  const getRowClassName = (row, index) => {
    try {
      return typeof rowClassName === 'function' ? rowClassName(row, index) : rowClassName
    } catch (e) {
      return {}
    }
  }

  const cellInnerHeight = computed(() => {
    return tableProps['bodyCellHeight'] - 1
  })

  const getSubRowKey = (subRow) => {
    return [props.pranetRowKey, getRowKey(subRow)].filter(Boolean).join('-')
  }
</script>

<style lang="scss" scoped>
  .p-table-body-row {
    // transition: transform 0.3s ease-out;
  }
  .p-table-body-row.is-selected {
    // background: #e6f4ff;
    background: var(--select-bg);
    &:hover {
      // background: #bae0ff;
      background: var(--select-hover-bg);
    }
  }
</style>
