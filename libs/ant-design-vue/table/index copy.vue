<template>
  <!--  {{ rawAttrs }}-->
  <ATable
    :data="tableData"
    ref="tableRef"
    v-bind="rawAttrs"
    v-on="listeners"
    :rowKey="rowKey"
    :border="border"
    :row-class-name="rowClassNameGen"
    class="c-table"
  >
    <el-table-column
      width="60"
      v-if="selection"
      :fixed="hasLeftFixed"
      :className="cellClassNameGen({ property: 'selection' })"
      align="center"
    >
      <template #header>
        <Checkbox
          v-model="currentCheckedAll"
          :indeterminate="indeterminate"
          @change="handleSelectionAllChange"
        >
        </Checkbox>
      </template>
      <template #default="{ row }">
        <Checkbox
          v-model="currentChecked"
          :label="row[rowKey]"
          :value="row[rowKey]"
          @change="handleSelectionChange($event, row)"
          :disabled="unSelectionList.includes(row[rowKey])"
        ></Checkbox>
      </template>
    </el-table-column>
    <el-table-column type="expand" v-if="$slots.tableExpand">
      <template #default="scope">
        <slot name="tableExpand" v-bind="scope"></slot>
      </template>
    </el-table-column>
    <el-table-column
      type="index"
      width="120"
      align="center"
      :className="cellClassNameGen({ property: 'index' })"
      :fixed="hasLeftFixed"
      v-if="seq"
    >
      <template #header>序号</template>
      <template #default="scope">{{ getIndex(scope) }}</template>
    </el-table-column>
    <template v-for="column in columns" :key="column.prop">
      <ColumnItem :column="column" itemProp="list" :className="cellClassNameGen(column)">
        <template #[column.prop]="scope">
          <slot :name="column.prop" v-bind="scope"></slot>
        </template>
        <template #[`${column.prop}Header`]>
          <slot :name="`${column.prop}Header`"></slot>
        </template>
      </ColumnItem>
    </template>
    <!-- <template #empty>
      <slot name="empty">
        <img src="@/assets/logo-mini.svg" width="280" />
        <br />
        暂无数据
      </slot>
    </template> -->
  </ATable>
</template>

<script setup name="Table">
import { ref, computed, useAttrs } from 'vue'
import { Table as ATable } from 'ant-design-vue'
// import Table from '../data/table'
// import TableColumn from '../data/table-column'
import Checkbox from '../form/checkbox'

import ColumnItem from './column-item'

import { kebabCase } from '../utils'

const props = defineProps({
  rowKey: {
    type: [String, Function],
    default: 'id'
  },
  data: { rquired: true },
  columns: { required: true },
  seq: {
    type: Boolean,
    default: true
  },
  page: {},
  selection: {
    type: Boolean,
    default: false
  },
  selectionList: {
    type: Array,
    default: () => []
  },
  unSelectionList: {
    type: Array,
    default: () => []
  },
  border: {
    type: Boolean,
    default: true
  },
  rowClassName: {
    type: [String, Function],
    default: ''
  }
})

const emits = defineEmits(['update:selectionList', 'selection-change', 'select'])

const rawAttrs = useAttrs()

const listeners = (() => {
  const o = {}
  for (let i in rawAttrs) {
    if (/^on/.test(i) && typeof rawAttrs[i] === 'function') {
      const key = kebabCase(i.replace(/^on/, ''))
      o[key] = rawAttrs[i]
    }
  }
  return o
})()

const tableRef = ref(null)
const tableData = computed(() => props.data || [])

const hasLeftFixed = computed(() => {
  const checkColumFixed = (column = {}) => column.fixed === true || column.fixed === 'left'
  return props.columns.some(
    (column) =>
      checkColumFixed(column) || checkColumFixed(column.attrs) || checkColumFixed(column.tableAttrs)
  )
})
const getIndex = (scope) => {
  const { size = 0, current = 1 } = props.page || {}
  return scope.$index + 1 + (current - 1) * size
}
const proxy = (method, ...args) => {
  try {
    tableRef.value[method](...args)
  } catch (e) {
    console.log('error method', e)
  }
}

const cellClassNameGen = (column) => {
  return `el-table-cell__${column.property || column.prop}`
}
let rowClassNameGen = (...args) => {
  const { row = {} } = args[0] || {}
  let firstC
  try {
    firstC = props.rowClassName(...args)
  } catch (e) {
    firstC = props.rowClassName
  }
  return [row.$editable ? 'table__row-editable' : '', firstC].join(' ')
}

if (props.transition) {
  const { rowClassName: transitionRowClassName } = useTransition(props.rowKey)
  rowClassNameGen = (...args) => {
    return [rowClassNameGen, transitionRowClassName(...args)].join(' ')
  }
}

const useSelectionWatcher = () => {
  //
  const currentCheckedAll = ref(false)
  const currentChecked = ref([])
  const indeterminate = ref(false)

  const checkAllStatus = () => {
    const list = (props.data || [])
      .map((v) => v[props.rowKey])
      .filter((v) => !props.unSelectionList.includes(v))

    currentCheckedAll.value =
      !!list.length &&
      list.every((val) => {
        return currentChecked.value.includes(val)
      })
    if (currentCheckedAll.value) {
      indeterminate.value = false
    } else {
      indeterminate.value =
        !!list.length &&
        list.some((val) => {
          return currentChecked.value.includes(val)
        })
    }
  }
  watch(
    () => props.data,
    (v) => {
      checkAllStatus()
    }
  )

  const _selectionList = ref(props.selectionList)

  watch(
    () => _selectionList.value,
    (val) => {
      currentChecked.value = val || []
      checkAllStatus()
    },
    { immediate: true }
  )

  const handleSelectionAllChange = (checked) => {
    let list = _selectionList.value
    let rowKey = props.rowKey

    let dataKeys = props.data
      .map((val) => val[rowKey])
      .filter((val) => !props.unSelectionList.includes(val))
    list = list.filter((val) => !dataKeys.includes(val))

    if (checked) {
      list = list.concat(dataKeys)
    }
    _selectionList.value = list
    emits('selection-change', list)
    emits('update:selectionList', list)
  }

  const handleSelectionChange = (checked, row) => {
    const rowKey = props.rowKey
    let list = _selectionList.value
    if (checked) {
      list = list.concat(row[props.rowKey])
    } else {
      list = list.filter((val) => val !== row[rowKey])
    }
    _selectionList.value = list

    emits('selection-change', list)
    emits('select', checked, row)
    emits('update:selectionList', list)
    checkAllStatus()
  }

  return {
    currentCheckedAll,
    currentChecked,
    handleSelectionAllChange,
    handleSelectionChange,
    indeterminate
  }
}
const {
  currentCheckedAll,
  currentChecked,
  handleSelectionAllChange,
  handleSelectionChange,
  indeterminate
} = useSelectionWatcher()
</script>
