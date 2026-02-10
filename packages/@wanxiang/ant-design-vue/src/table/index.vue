<!--
 * @Author: slc
 * @Date: 2024-12-10 08:56:44
 * @LastEditors: YRJ
 * @LastEditTime: 2025-01-21 08:58:01
 * @FilePath: \keyaccount-web\libs\ant-design-vue\table\index.vue
-->
<template>
  <ATable
    :data-source="tableData"
    :columns="_columns"
    ref="tableRef"
    v-bind="rawAttrs"
    v-on="listeners"
    :pagination="false"
    :scroll="{ x: 'max-content' }"
    :size="props.size"
    :rowKey="rowKey"
    @resizeColumn="handleResizeColumn"
    class="table-out-border"
  >
    <template #headerCell="{ column, title }">
      <slot :name="`${column.prop}Header`">{{ column.header || title }}</slot>
      <slot name="headerCell" v-bind="{ column, title }"></slot>
    </template>

    <template #bodyCell="{ text, record, index, column }">
      <template v-if="!hasDefaultSlot && column">
        <c-tag
          v-if="
            column.dataIndex == 'status' &&
            column.options &&
            record[column.dataIndex] !== 'null' &&
            (record[column.dataIndex] || record[column.dataIndex] == 0)
          "
          :color="record.status == 0 ? 'red' : record.status == 1 ? 'green' : ''"
        >
          {{ render(column, record, index, text) }}
        </c-tag>
        <slot
          v-else
          :name="column.prop"
          :row="record"
          :record="record"
          :index="index"
          :column="column"
        >
          {{ record[column.dataIndex] !== 'null' ? render(column, record, index, text) : '' }}
        </slot>
      </template>

      <slot name="bodyCell" :row="record" :record="record" :index="index" :column="column"></slot>
    </template>
  </ATable>
</template>

<script setup name="Table">
import { ref, computed, useAttrs, getCurrentInstance, watch } from 'vue'
import { Table as ATable } from 'ant-design-vue'

import { kebabCase, findByValues } from '../utils'

const props = defineProps({
  rowKey: {
    type: [String, Function],
    default: 'id'
  },
  data: { rquired: true },
  columns: { type: Array, default: () => [] },
  seq: {
    type: Boolean,
    default: true
  },
  page: {},
  size: {
    type: String,
    default: 'small'
  }

  // selectionList: {
  //   type: Array,
  //   default: () => []
  // },
  // unSelectionList: {
  //   type: Array,
  //   default: () => []
  // },
})

const selectionList = defineModel('selectionList')
const unSelectionList = defineModel('unSelectionList')

const rawAttrs = { ...useAttrs() }

// const _columns = computed(() => {
//   return props.columns.map((item) => {
//     return {
//       ...item,
//       key: item.prop,
//       title: item.label,
//       dataIndex: item.prop
//     }
//   })
// })
// 使用响应式 实现列拖拽
const _columns = ref([])
watch(
  () => props.columns,
  () => {
    _columns.value = props.columns.map((item) => {
      return {
        ...item,
        key: item.prop,
        title: item.label,
        dataIndex: item.prop
      }
    })
  },
  {
    deep: true,
    immediate: true
  }
)

const hasDefaultSlot = !!getCurrentInstance().slots.default

const listeners = (() => {
  const o = {}
  for (let i in rawAttrs) {
    if (/^on/.test(i) && typeof rawAttrs[i] === 'function') {
      const key = kebabCase(i.replace(/^on/, ''))
      o[key] = rawAttrs[i]
      delete rawAttrs[i]
    }
  }
  return o
})()

const tableRef = ref(null)
const tableData = computed(() => props.data || [])

const render = (column, record, index, text) => {
  return column.formatter
    ? column.formatter(record, index, text)
    : column.options
      ? findByValues(column.options, text)
      : text
}
//   列拖拽
const handleResizeColumn = (w, col) => {
  col.width = w
}
</script>
