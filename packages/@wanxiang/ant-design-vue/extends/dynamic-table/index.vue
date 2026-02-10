<template>
  <a-card
    :class="'dynamic-table' + ' ' + cardClassName + ' main-view-table-card'"
    id="main-view-card"
    :version="VERSION"
    :style="{
      '--table-font-size': `${token.tableFontSize ?? 14}px`,
      '--tag-font-size': `${token.tableFontSize ? token.tableFontSize - 2 : 12}px`,
      '--table-border-radius': `${2}px`,
      '--primary-color': token.colorPrimary,
      '--primary-color-hover': token.colorPrimaryHover,
    }"
  >
    <!-- <a-button @click="rowSelection.selectedRowKeys.pop()">改变</a-button> -->
    <!-- {{ rowSelection.selectedRowKeys }} -->
    <!-- {{ rowSelection.selectedRows.length }} -->
    <!-- {{ maxH }} -->
    <!-- {{ tableHeight2 }} -->
    <!-- {{ cardClassName }} -->
    <!-- {{ colState }} -->
    <!-- {{ _columns }} -->
    <!-- {{ dataSet[0] }} -->
    <!-- {{ operations.length }} -->
    <!-- {{ optCount }} -->
    <!-- {{ tableRef?.wrapperScrollbarSize.width }} -->
    <!-- {{ xVirtual }} -->

    <div class="dynamic-table__header not-data-area" v-if="!hideHeader">
      <div class="dynamic-table__header__left">
        <template v-if="!hideTitle">
          <span>{{ tableTitle || '数据列表' }}</span>
          <ColumnSetting
            :columns="column"
            @init="onColumnsInit"
            :tableKey="tableKey"
          ></ColumnSetting>
        </template>
      </div>
      <div class="dynamic-table__header__right">
        <div class="dynamic-table__header__menu-right">
          <template v-for="(menu, index) in headerOps" :key="index">
            <!-- 自定义按钮，需要传的参数是选中的所有数据的key，所有选中的key是需要前端维护的，但是选中数据不一定 -->
            <component
              :is="menu.component"
              :ref="(el) => (menu.hasRef === true ? (menu.ref = el) : '')"
              v-bind="
                menu.attrs ? menu.attrs(rowSelection.selectedRowKeys) : {}
              "
              v-on="
                menu.ons ? menu.ons(rowSelection.selectedRowKeys, emits) : {}
              "
              v-permission="menu.permission"
              class="table-header-btn"
              >{{
                menu.text ? menu.text(rowSelection.selectedRowKeys) : ''
              }}</component
            >
          </template>
        </div>
        <!-- </slot> -->
      </div>
    </div>
    <div
      style="border-bottom: 1px solid #f0f0f0; margin: 0 -16px 12px -16px"
      v-if="!hideHeader && !hideTitle && hasLine"
      class="not-data-area"
    ></div>
    <div class="dynamic-table-container" :version="VERSION">
      <div class="not-data-area">
        <slot name="alert"> </slot>
      </div>
      <div
        class="dynamic-table__extend not-data-area"
        v-if="!hideSelectInfo && selectType == 'checkbox' && !disableSelect"
      >
        <AlertBar
          @clear="clearSelect"
          :showButton="rowSelection.selectedRowKeys.length > 0"
        >
          已选择 {{ rowSelection.selectedRowKeys.length }} /
          {{ myPage.total }} 条数据{{ selectOtherMessage }}
        </AlertBar>
      </div>
      <div
        class="dynamic-table__body"
        ref="containerRef"
        :style="{
          '--table-font-size': `${token.tableFontSize ?? 14}px`,
          '--tag-font-size': `${token.tableFontSize ? token.tableFontSize - 2 : 12}px`,
          '--table-border-radius': `${2}px`,
        }"
      >
        <!-- 样式脚本 -->
        <div v-html="tableBodyStyle"></div>
        <div v-html="animationStyle"></div>
        <component
          ref="tableRef"
          :is="tableComponentName"
          :key="tableKey"
          :data-source="tableData"
          :columns="myColumns"
          :row-selection="disableSelect ? undefined : rowSelection"
          :loading="tableLoading"
          :bordered="false"
          :pagination="false"
          :seq="seq"
          :custom-header-row="customHeaderRow"
          :rowKey="rowKey"
          :xVirtual="xVirtual"
          :rangeSelection="true"
          size="small"
          :rowHeight="cellSize.height"
          v-bind="$attrs"
          :customCell="performanceCustomCell"
          :getRecordIndex="getRecordIndex"
          :pageObj="pageObj"
          :customHeaderCell="performanceCustomHeaderCell"
          :class="randomName"
          :tableScroll="tableScroll"
          :bodyCellHeight="cellHeight"
          :no-filter="noFilter"
          @change="tableChange"
          @filter="handleFilter"
          @resizeColumn="handleResizeColumn"
          @rowDbclick="handleDbclick"
          class="yexiao-table"
        >
          <template #bodyCell="scope">
            <BodyCell
              v-bind="scope"
              :operations="operations"
              :optCount="optCount"
              :maxCellWidth="maxCellWidth"
              :optCanFold="optCanFold"
              :rowKeyName="rowKey"
              @init="onCellInit"
            ></BodyCell>
          </template>
          <!-- 自定义组件有text和select类型，需要加filter对象，number类型不管自定义还是预设类型都只需要加filterType -->
          <!-- noFilter默认为true，column.noFilter默认为false -->
          <template
            #customFilterDropdown="{ column }"
            v-if="noFilter === false && column.noFilter !== true"
          >
            <div v-if="column.filterType === 'number'" class="column-btn">
              <FilterNumber
                @filter="(query) => onFilter(query, column)"
              ></FilterNumber>
            </div>
            <div v-else-if="column.type === 'input'" class="column-btn">
              <FilterText
                @filter="(query) => onFilter(query, column)"
              ></FilterText>
            </div>
            <div v-if="column.type === 'select'" class="column-btn">
              <FilterSelect
                :options="column.options"
                @filter="(query) => onFilter(query, column)"
              ></FilterSelect>
            </div>
            <div
              v-if="['date', 'rangeDate', 'singleDate'].includes(column.type)"
              class="column-btn"
            >
              <FilterTime
                @filter="(query) => onFilter(query, column)"
              ></FilterTime>
            </div>
            <div v-if="column.isCustome && column.filter" class="column-btn">
              <FilterCustome
                :column="column"
                @filter="(query) => onFilter(query, column)"
              ></FilterCustome>
            </div>
          </template>
        </component>
      </div>
      <!-- 出现条件：无数据或有bottomAlert，暂时不能改，要等滚动问题修复 -->
      <!-- <div class="dynamic-table__footer-space" v-if="dataSet.length === 0 || slots.bottomAlert" style="height: 12px;"></div> -->
      <div class="dynamic-table__footer-space" style="height: 12px"></div>
      <div class="dynamic-table__footer">
        <slot name="bottomAlert"></slot>
        <!-- 出现条件：无数据且有bottomAlert -->
        <div
          class="dynamic-table__alert-space"
          v-if="dataSet.length === 0 && slots.bottomAlert"
          style="height: 12px"
        ></div>
        <template v-if="myPage !== false && dataSet.length != 0 && !hidePage">
          <a-pagination
            v-model:current="myPage.current"
            v-model:page-size="myPage.pageSize"
            :page-size-options="pageSizeOptions"
            show-quick-jumper
            show-size-changer
            show-less-items
            :total="myPage.total"
            :show-total="() => `共计 ${myPage.total} 条`"
            @change="handlePageChange"
            style="float: right; margin-top: 10px; margin-right: 10px"
            class="main-table-pagination"
          />
        </template>
      </div>
    </div>
  </a-card>
  <div :style="{ height: bottomBarH, transition: 'height 0.1s ease' }"></div>
  <BottomOptions :isShow="showBottomOptions">
    <a-space>
      <template v-for="(i, k) in bottomOps" :key="k">
        <!-- 自定义按钮，需要传的参数是选中的所有数据的key，所有选中的key是需要前端维护的，但是选中数据不一定 -->
        <component
          :is="i.component"
          :ref="(el) => (i.hasRef === true ? (i.ref = el) : '')"
          v-bind="i.attrs ? i.attrs(rowSelection.selectedRowKeys) : {}"
          v-on="
            i.ons
              ? i.ons(
                  rowSelection.selectedRowKeys,
                  emits,
                  rowSelection.selectedRows
                )
              : {}
          "
          v-permission="i.permission"
          class="table-header-btn"
          >{{ i.text ? i.text(rowSelection.selectedRowKeys) : '' }}</component
        >&nbsp;
      </template>
    </a-space>
  </BottomOptions>
  <!-- <CopyOutlined
    @click="handleColSelect"
    v-show="colSelectBtnVisible"
    id="col-select-btn"
    :style="colSelectBtnStyle"
    v-on="btnEvents"
  /> -->
</template>

<script setup>
import {
  ref,
  reactive,
  computed,
  watch,
  provide,
  onMounted,
  onUnmounted,
  onActivated,
  onDeactivated,
  inject,
  nextTick,
  useSlots,
} from 'vue'
import { useRouter } from 'vue-router'

import cryptoJs from 'crypto-js'
import { cloneDeep } from 'lodash'
import _ from 'lodash'

import { CopyOutlined } from '@ant-design/icons-vue'

import ColumnSetting from '../dynamic-common/components/ColumnSetting.vue'

import MenuRight from '../dynamic-common/components/MenuRight.vue'
import AlertBar from '../dynamic-common/components/AlertBar.vue'
import BodyCell from '../dynamic-common/components/BodyCell.vue'
import { VERSION } from '../../src/version'
import BottomOptions from '../components/BottomOptions.vue'

// import PerformanceTable from '../surly-table'
// import '../surly-table/index.less'

import PerformanceTable, { ROW_OPERATION_KEY } from '../performance-table'
import searchEngine from '../dynamic-common/utils/searchEngine'
// import PerformanceTable from '../table'

import { isNumber } from 'lodash'

import FilterNumber from '../performance-table/Header/components/FilterNumber.vue'
import FilterText from '../performance-table/Header/components/FilterText.vue'
import FilterSelect from '../performance-table/Header/components/FilterSelect.vue'
import FilterTime from '../performance-table/Header/components/FilterTime.vue'
import FilterCustome from '../performance-table/Header/components/FilterCustome.vue'

const slots = useSlots()

const props = defineProps({
  tableTitle: {
    type: String,
    // default: ''
  },
  column: {
    type: Array,
    default: () => [],
  },
  dataSet: {
    type: Array,
    default: () => [],
  },
  headerOps: {
    type: Array,
    default: () => [],
  },
  bottomOps: {
    type: Array,
    default: () => [],
  },
  operations: {
    type: Array,
    default: () => [],
  },
  operationsWidth: {
    type: Number,
    default: 150,
  },
  optCount: {
    type: Number,
    default: 1,
  },
  hideHeader: {
    type: Boolean,
    default: false,
  },
  hideTitle: {
    type: Boolean,
    default: false,
  },
  hideSelectInfo: {
    type: Boolean,
    default: false,
  },
  hidePage: {
    type: Boolean,
    default: false,
  },
  performance: {
    type: Boolean,
    default: true,
  },
  disableSelect: {
    type: Boolean,
    default: false,
  },
  uniqueKeyName: {
    type: String,
    default: '',
  },
  cellSize: {
    type: Object,
    default: () => ({
      width: 120,
      height: 44,
    }),
  },
  selectType: {
    type: String,
    default: 'checkbox',
  },
  loading: Boolean,
  pageObj: {},
  pageSizeOptions: {
    type: Array,
    // default: () => [10, 20, 50, 100, 200]
    default: () => ['10', '20', '50', '100', '200', '500'],
    // default: () => [10, 20, 50, 100, 200, 500]
  },
  table: {},
  seq: {
    type: Boolean,
    default: true,
  },
  hasLine: {
    type: Boolean,
    default: true,
  },
  selectOtherMessage: {
    type: String,
    default: '',
  },
  searchForm: {
    type: Object,
    default: () => {
      return {}
    },
  },
  // record预处理函数:用于预处理每个record,替代之前写在attrs或ons里的代码
  recordPreProcess: {
    type: Function,
    default: () => {},
  },
  tableMaxHeight: {
    type: String,
    default: '',
    // default: '898px'
  },
  tableMinHeight: {
    type: String,
    default: '',
  },
  // 遗留属性，优先级低于tableMaxHeight
  tableHeight: {
    type: [Number, String],
    default: 938,
  },
  fixBottomValue: {
    type: Number,
    default: 10,
  },
  staySroll: {
    type: Boolean,
    default: true,
  },
  optCanFold: {
    type: Boolean,
    default: true,
  },
  autoColumnWidth: {
    type: Boolean,
    default: true,
  },
  getRecordIndex: {
    type: Function,
    default: (record, i, pageObj) => {
      if (
        pageObj === false ||
        pageObj.current === undefined ||
        pageObj.pageSize === undefined
      )
        return i + 1
      return i + 1 + (pageObj.current - 1) * pageObj.pageSize
    },
  },
  xVirtual: {
    type: Boolean,
    default: true,
  },
  // 是否在页面中
  inPage: {
    type: Boolean,
    default: false,
  },
  emptyText: {
    type: String,
    // default: '暂无数据',
  },
  bodyCellHeight: {
    type: Number,
    default: 46,
  },
  keepSelect: {
    type: Boolean,
    default: false,
  },
  noFilter: {
    type: Boolean,
    default: true,
  },
})

import { theme } from 'ant-design-vue'
const { useToken } = theme
const { token } = useToken()
const cellHeight = computed(() => {
  if (token.value.tableLineHeight) return Number(token.value.tableLineHeight)
  return props.bodyCellHeight
})
watch(
  () => token.value.tableFontSize,
  () => {
    setColumnWidth(tableData.value)
  }
)
const textFont = computed(() => {
  if (token.value.tableFontSize)
    return `${token.value.tableFontSize}px MiSans-Regular normal`
  else return '14px MiSans-Regular normal'
})
const tagTextFont = computed(() => {
  if (token.value.tableFontSize)
    return `${token.value.tableFontSize - 2}px 黑体 normal`
  else return '14px 黑体 normal'
})

const emits = defineEmits(['pageChange', 'tableChange', 'onSelect'])

provide('emits', emits)
provide('emptyText', ref(props.emptyText || '暂无数据'))
const tableScroll = inject('tableScroll', ref(true))

const headerOps2 = computed(() => props.headerOps)

const tableComponentName = computed(() => {
  return props.table || props.performance ? PerformanceTable : 'a-table'
})

const router = useRouter()
const tableKey = (() => {
  return `column_${router.currentRoute.value.fullPath}_${cryptoJs.MD5(
    props.column.map((v) => v.dataIndex).join('')
  )}`
})()

const colState = ref({})

const _columns = ref([])

const myColumns = computed(() => {
  let cols = _columns.value
  // cols.forEach((item) => {
  //   const colProp = colState.value[item.dataIndex] || {}
  //   Object.assign(item, colProp)
  // })
  cols = cols
    .map((item) => {
      const colProp = colState.value[item.dataIndex] || {}
      return {
        ...item,
        ...colProp,
        // fixed: false
      }
    })
    .filter((v) => !v.hidden)
    .filter((v) => v.fieldStatue === 'show')
    .sort((o1, o2) => o1.columnSortKey - o2.columnSortKey)
  cols.forEach((item) => {
    if (item.type !== 'operations') {
      item.resizable = true
      item.ellipsis = true
      item.width = item.width || 120
    }
  })

  return cols.concat(
    props.operations.length
      ? {
          title: '操作',
          dataIndex: 'operations',
          fieldStatue: 'show',
          type: 'operations',
          resizable: false,
          width:
            props.optCount >= 0 ? maxOptCellWidth.value : props.operationsWidth,
          // width: props.operationsWidth,
          fixed: 'right',
          ellipsis: false,
        }
      : []
  )
})
// 有columnsSetting 初始化交给 ColumnSetting
const onColumnsInit = (res) => {
  colState.value = res
  setTimeout(() => {
    emits('updateColumnProp')
  })
}
watch(
  () => props.column,
  () => {
    _columns.value = props.column
  },
  {
    immediate: true,
    deep: true,
  }
)

const customHeaderRow = () => {}

const performanceCustomCell = ({ record, rowIndex, column }) => {
  return {
    class: `custom-table-cell custom-table-cell-${column.dataIndex}`,
    'data-key': column.dataIndex,
    'data-rowIndex': rowIndex,
    'data-selectable': 1,
    'data-value': record[column.dataIndex],
    'data-ellipsis': +!!column.ellipsis,
  }
}

/*********** rowKey相关 ***********/
const checkUniqueKey = (data) => {
  if (props.uniqueKeyName === '') return false
  const keys = data.map((v) => v[props.uniqueKeyName])
  if (new Set(keys).size !== data.length) {
    // console.error('数据源中存在重复的key，请检查dataSet中' + props.uniqueKeyName + '的值是否重复')
    return false
  }
  return true
}
const setUniqueKey = (data) => {
  const copyData = _.cloneDeep(data)
  return copyData.map((item, index) => {
    item.key = `${item.id}_${index}_${props.pageObj.pageSize}_${props.pageObj.current}`
    return item
  })
}
const tableData = ref([])
const tableRef = ref(null)
let oldSearch = {}
const reloadData = async (newVal) => {
  await nextTick()
  // 需要重置maxOptCellWidth
  maxOptCellWidth.value = 62
  newVal.map((v, i) => {
    props.recordPreProcess(v, i)
  })
  // 需要根据search变化清空选中记录旧search对象
  checkSearchChange(props.searchForm, oldSearch)
  oldSearch = _.cloneDeep(props.searchForm)
  // 更新colState
  colState.value = JSON.parse(localStorage.getItem(tableKey) || '{}')
  setColumnWidth(newVal)
  const oldScrollTop = tableRef.value.getTableBodyContainer().scrollTop
  const oldScrollLeft = tableRef.value.getTableBodyContainer().scrollLeft
  // 检查唯一性，如果不唯一需要重新设置
  if (!checkUniqueKey(newVal)) {
    tableData.value = []
    rowKey.value = 'key'
    tableData.value = setUniqueKey(newVal)
  } else {
    rowKey.value = props.uniqueKeyName
    newVal.map((item) => (item.key = item[props.uniqueKeyName]))
    tableData.value = _.cloneDeep(newVal)
    syncCurrentPage()
  }
  // 更新data后，需要根据stay属性决定是否保持滚动高度
  if (props.staySroll === false) {
    setTimeout(() => {
      tableRef.value.getTableBodyContainer().scrollTo(0, 0)
    })
    setTimeout(() => {
      emits('updateColumnProp')
    })
  }
  // 更新times
  tableRef.value.resetTimes()
}
watch(() => props.dataSet, reloadData, { deep: true, immediate: true })
onActivated(() => reloadData(props.dataSet))
/*********** rowKey相关（end） ***********/

/*********** selection相关 ***********/
const rowKey = ref(props.uniqueKeyName)
const clearSelect = (notEmit = false) => {
  rowSelection.selectedRowKeys = []
  rowSelection.selectedRows = []
  if (notEmit) return
  emits('onSelect', rowSelection.selectedRowKeys, rowSelection.selectedRows)
}
const getCurrentPageKeys = () => {
  return tableData.value
    .filter((item) => !item.canNotSelect)
    .map((item) => item[rowKey.value])
}
const clearCurrentPage = (keysInthisPage) => {
  rowSelection.selectedRowKeys = rowSelection.selectedRowKeys.filter(
    (item) => !keysInthisPage.includes(item)
  )
  rowSelection.selectedRows = rowSelection.selectedRows.filter(
    (item) => !keysInthisPage.includes(item[rowKey.value])
  )
}
const addCurrentPage = (keysInthisPage) => {
  keysInthisPage.forEach((key) => {
    rowSelection.selectedRowKeys.push(key)
    rowSelection.selectedRows.push(
      tableData.value.find((item) => item[rowKey.value] === key)
    )
  })
}
const isFullSelected = (keysInthisPage) => {
  // 判断当前页是否选满了
  let flag = true
  keysInthisPage.forEach((key) => {
    if (!rowSelection.selectedRowKeys.includes(key)) {
      flag = false
    }
  })
  return flag
}
const addSelectRecord = (record) => {
  rowSelection.selectedRowKeys.push(record[rowKey.value])
  rowSelection.selectedRows.push(record)
}
const deleteSelectRecord = (record) => {
  rowSelection.selectedRowKeys = rowSelection.selectedRowKeys.filter(
    (item) => item !== record[rowKey.value]
  )
  rowSelection.selectedRows = rowSelection.selectedRows.filter(
    (item) => item[rowKey.value] !== record[rowKey.value]
  )
}
const setSelectKeys = (keys) => {
  rowSelection.selectedRowKeys = keys
  syncCurrentPage()
  emits('onSelect', rowSelection.selectedRowKeys, rowSelection.selectedRows)
}
const syncCurrentPage = () => {
  const keys = tableData.value.map((item) => item[rowKey.value])
  const selectedKeysInPage = rowSelection.selectedRowKeys.filter((item) =>
    keys.includes(item)
  )
  clearCurrentPage(keys)
  addCurrentPage(selectedKeysInPage)
}
const rowSelection = reactive({
  selectedRowKeys: [],
  selectedRows: [],
  type: props.selectType,
  selectedKeysInPage: [],
  isSelectAll: false,
  onChange: function (val) {
    //   rowSelection.selectedRowKeys = val
  },
  getCheckboxProps: (record) => ({
    disabled: record.canNotSelect,
  }),
  columnWidth: '90px',
  onSelect(record, selected, selectedRows, nativeEvent) {
    // 处理:selectedRowKeys, selectedRows
    // radio时,先删除所有,再添加当前,
    // checkbox时,先删除当前,再根据selected决定是否添加当前
    if (props.selectType === 'radio') {
      clearSelect(true)
      if (selected) {
        addSelectRecord(record)
      }
    } else {
      deleteSelectRecord(record)
      if (selected) {
        addSelectRecord(record)
      }
    }
    emits('onSelect', rowSelection.selectedRowKeys, rowSelection.selectedRows)
  },
  onSelectAll(selected, selectedRows, changeRows) {
    // 放弃changeRows,因为不适配禁用
    // 处理:selectedRowKeys, selectedRows,isSelectAll
    // 先删除当页,selected时再添加当页
    const keys = getCurrentPageKeys()
    const isFull = isFullSelected(keys)
    clearCurrentPage(keys)
    if (!isFull) {
      addCurrentPage(keys)
    }
    emits('onSelect', rowSelection.selectedRowKeys, rowSelection.selectedRows)
  },
})
// 双击同于单选，如果当前项已选中就取消，非选中就选中
const handleDbclick = (index) => {
  if (props.disableSelect === true) return
  const record = tableData.value[index]
  if (record?.canNotSelect) return
  const selected = !rowSelection.selectedRowKeys.includes(record[rowKey.value])
  deleteSelectRecord(record)
  if (props.selectType === 'radio') clearSelect()
  if (selected) {
    addSelectRecord(record)
  }
  emits('onSelect', rowSelection.selectedRowKeys, rowSelection.selectedRows)
}
// 监听searchForm变化，清空选项（重置查询时，需要清空，翻页不清空）
// watch(
//   () => props.searchForm,
//   (newVal, oldVal) => {
//     if (props.keepSelect === true) return
//     if (!_.isEqual(newVal, oldVal)) {
//       clearSelect()
//     }
//   },
//   { deep: true }
// )
const checkSearchChange = (newVal, oldVal) => {
  if (props.keepSelect === true) return
  if (!_.isEqual(newVal, oldVal)) {
    clearSelect()
  }
}
/*********** selection相关（end） ***********/

const handleResizeColumn = (width, column, status) => {
  if (status === 'end') {
    const colsState = cloneDeep(colState.value)
    const state =
      colsState[column.dataIndex] || (colsState[column.dataIndex] = {})
    state.width = width
    try {
      localStorage.setItem(tableKey, JSON.stringify(colsState))
    } catch (e) {
      console.error(e)
      localStorage.setItem(tableKey, JSON.stringify(ref(colsState)))
    }
    setTimeout(() => {
      setColumnWidth(tableData.value)
      setTimeout(() => {
        emits('updateColumnProp')
      })
    }, 100)
  }
}

const myPage = computed({
  get() {
    return props.pageObj
  },
  set(v) {
    Object.assign(props.pageObj, v)
  },
})

const handlePageChange = (current, pageSize) => {
  myPage.value = {
    // ...myPage.value,
    current,
    pageSize,
  }

  rowSelection.selectedRowKeys = rowSelection.selectedRowKeys.concat()

  emits('pageChange', myPage.value)
}

/*********** tableHeight相关 ***********/
const tableHeight2 = ref(300)
// 防止抖动处理
const bottomBarH = ref('0px')
const showBottomOptions = computed(() => {
  return rowSelection.selectedRowKeys.length > 0 && props.bottomOps.length > 0
    ? true
    : false
})
const animationStyle = ref('')
watch(
  () => showBottomOptions.value,
  (val) => {
    if (val) {
      animationStyle.value = `<style>.${preName} .p-table-body { transition: height 0.1s ease }</style>`
      bottomBarH.value = '66px'
    } else {
      bottomBarH.value = '0px'
      animationStyle.value = ''
    }
  }
)
// 表格高度
const maxH = computed(() => {
  // 在tableHeight和tableMaxHeight中选择，fix-bottom优先于tableMaxHeight优先于tableHeight，
  const bottomHeight = showBottomOptions.value ? 66 : 0
  if (props.tableMaxHeight === '' && props.tableHeight !== 'fix-bottom')
    return props.tableHeight - bottomHeight
  else if (props.tableHeight === 'fix-bottom')
    return tableHeight2.value - bottomHeight
  else return `calc(${props.tableMaxHeight} - ${bottomHeight}px)`
})
const dataHeight = (lineNum) => {
  return `${cellHeight.value * lineNum + tableRef.value?.wrapperScrollbarSize?.width}px`
}
const preName = `table-${Math.floor(Math.random() * 1000000)}`
const randomName = `${preName} main-view-table`
// 表格自适应最大高度
const tableBodyStyle = ref('<style></style>')
watch(
  () => [
    props.tableMaxHeight,
    props.tableMinHeight,
    props.dataSet,
    props.tableHeight,
    props.inPage,
    tableScroll.value,
    cellHeight.value,
    maxH.value,
    tableData.value,
  ],
  () => {
    setTimeout(() => {
      // 此种情况不在此列
      if (['fit-content'].includes(maxH.value)) return
      let h = maxH.value
      if (isNumber(maxH.value)) h += 'px'
      // h：聚合height和maxHeight，设置为maxHeight，minHeight就是minHeight
      // 有h，无min
      if (h !== '' && props.tableMinHeight === '') {
        tableBodyStyle.value = `<style>.${preName} .p-table-body { height: min(${h}, ${dataHeight(tableData.value.length)}) !important; }</style>`
      }
      // 无h，有min
      if (h === '' && props.tableMinHeight !== '') {
        tableBodyStyle.value = `<style>.${preName} .p-table-body { height: max(${props.tableMinHeight}, ${dataHeight(tableData.value.length)}) !important; }</style><style></style>`
      }
      // 有h，有min
      if (h !== '' && props.tableMinHeight !== '') {
        tableBodyStyle.value = `<style>.${preName} .p-table-body { height: min(${h}, ${dataHeight(tableData.value.length)}) !important; min-height: ${props.tableMinHeight} !important; }</style>`
      }
      // 根据tableScroll来确定表格是否可以滚动
      if (props.inPage)
        tableBodyStyle.value += `<style>.${preName} .p-table-body .p-table__wrapper { overflow-y: ${tableScroll.value ? 'auto' : 'hidden'} !important }</style>`
    })
    setTimeout(() => {
      if (maxH.value === 'fit-content') {
        tableBodyStyle.value = `<style>.${preName} .p-table-body { height: ${dataHeight(tableData.value.length)} !important; }</style>`
      }
    })
    setTimeout(() => {
      // 数据为空的情况
      if (tableData.value.length === 0) {
        tableBodyStyle.value = `<style>.${preName} .p-table-body { height: 166px !important; }</style>`
      }
    })
  },
  { immediate: true }
)
// fix-bottom需要单列
// 自适应高度
const cardClassName = `card-${Math.floor(Math.random() * 1000000)}`
let observer = null
let observer2 = null
let observer2Lock = false
const caculateHeight = () => {
  // 找到自己的底边
  const Item = document.querySelector(`.${cardClassName}`)
  if (!Item) return
  const ItemBottom = Item.getBoundingClientRect().bottom
  // 表格高度变化值等于原来的底边加上底边到窗口底边的差值
  const tableContainer = document.querySelector(`.${preName} .p-table-body`)
  const body = document.querySelector(`body`)
  const realHeight = tableContainer.getBoundingClientRect().height
  tableHeight2.value = Math.floor(
    realHeight + (window.innerHeight - ItemBottom) - props.fixBottomValue
  )
  if (!observer) {
    observer = new ResizeObserver(function (entries) {
      // 如果位置发生变化，这里的回调会被调用
      caculateHeight()
    })
    observer2 = new MutationObserver((list) => {
      if (!observer2Lock) {
        observer2Lock = true
        caculateHeight()
        setTimeout(() => {
          observer2Lock = false
        }, 100)
      }
    })
    observer.observe(tableContainer)
    observer2.observe(body, {
      attributes: true,
      subtree: true,
      childList: true,
    })
  }
}
// 窗口变化时吸底
const windowResizeObserver = new ResizeObserver(() => {
  if (props.tableHeight == 'fix-bottom') caculateHeight()
})
onMounted(() => {
  if (props.tableHeight === 'fix-bottom') {
    caculateHeight()
  }
})
onActivated(() => {
  if (props.tableHeight === 'fix-bottom') {
    caculateHeight()
  }
})
/*********** tableHeight相关（end） ***********/

/*********** 列宽计算相关（end） ***********/
import { getColumnText } from '../../src/utils/index'

// 计算文字长度
const calcTextLength = (text, font = '14px MiSans-Regular normal') => {
  let canvas = document.createElement('canvas')
  let context = canvas.getContext('2d')
  context.font = font
  return context.measureText(text).width
}
const calcCellWidth = (record, column) => {
  const text = getColumnText(record, column)
  let isTag = false
  if (column.type === 'select') isTag = true
  if (column.component?.name === 'ATag') isTag = true
  if (
    column.component?.props?.options !== undefined &&
    column.component?.name !== 'ASwitch'
  )
    isTag = true
  const basicLen =
    (isTag
      ? calcTextLength(text, tagTextFont.value)
      : calcTextLength(text, textFont.value)) + 17
  if (column.addWidth) return basicLen + column.addWidth(record)
  if (isTag) return basicLen + 16
  return basicLen
}
const calcColumnMaxWidth = (data, column) => {
  const textMaxWidth = data.reduce((pre, cur) => {
    const width = calcCellWidth(cur, column)
    return width > pre ? width : pre
  }, 0)
  const titleMaxWidth = calcTextLength(column.title, textFont.value) + 60
  return Math.min(Math.max(textMaxWidth, titleMaxWidth), 600)
}
const setColumnWidth = (data) => {
  if (!props.autoColumnWidth) return
  _columns.value.map((column) => {
    // 先检查本地有没有保存的宽度
    if (!colState.value[column.dataIndex]?.width) {
      column.width = calcColumnMaxWidth(data, column)
    }
  })
}
/*********** 列宽计算相关（end） ***********/

/*********** 操作列宽计算相关 ***********/
// 维护一个最大操作列cell宽度
const maxOptCellWidth = ref(62)
const onCellInit = (optWidth, hasFolder) => {
  const optWidthInt = parseInt(optWidth)
  maxOptCellWidth.value = Math.max(
    maxOptCellWidth.value,
    hasFolder ? optWidthInt + 32 + 16 : optWidthInt + 18
  )
}
let timer = null

onMounted(() => {
  setColumnWidth([])
  windowResizeObserver.observe(document.body)
  // timer = setInterval(clearOtherPops, 500)
})
onActivated(() => {
  setColumnWidth([])
  windowResizeObserver.observe(document.body)
  // timer = setInterval(clearOtherPops, 500)
})
onUnmounted(() => {
  windowResizeObserver.disconnect()
  clearInterval(timer)

  if (observer) observer.disconnect()
  if (observer2) observer2.disconnect()
  observer = null
  observer2 = null

  // 添加数据引用清理
  tableData.value = null
  _columns.value = null
  colState.value = null
  rowSelection.selectedRowKeys = []
  rowSelection.selectedRows = []
  filters = {}
  curPageData.value = null
})
onDeactivated(() => {
  windowResizeObserver.disconnect()
  clearInterval(timer)

  if (observer) observer.disconnect()
  if (observer2) observer2.disconnect()
  observer = null
  observer2 = null
})
/*********** 操作列宽计算相关（end） ***********/

const tableChange = (sorter) => {
  // 四个参数：page, filters, sorter, other
  if (!sorter.sorter)
    emits('tableChange', myPage.value, undefined, sorter, undefined)
  else {
    tableData.value.sort(sorter.sorter[sorter.order])
  }
}

// 需要维护filter内的字段，如果有多个字段还需要求交集
const filterLoading = ref(false)
const tableLoading = computed(() => props.loading || filterLoading.value)
let filters = {}
const curPageData = ref([])
const onFilter = (query, column) => {
  const copyQuery = { ..._.cloneDeep(query), column: _.cloneDeep(column) }
  handleFilter(copyQuery)
}
const handleFilter = async (query) => {
  // 筛选条件从无到有时，需要保存一个数据副本
  if (Object.keys(filters).every((key) => filters[key] === undefined)) {
    curPageData.value = tableData.value
  }
  filters[query.column.dataIndex] = query
  // if (['', undefined, null, []].includes(query.value)) filters[query.column.dataIndex] = undefined
  tableData.value = await searchEngine(
    curPageData.value,
    filters,
    query,
    filterLoading
  )
  reloadData(tableData.value)
}
// 监听data，变化时需要清空filters
watch(
  () => props.dataSet,
  () => {
    Object.keys(filters).forEach((key) => filters[key].clear())
    filters = {}
  }
)

defineExpose({
  clearSelect,
  selectKeys: rowSelection,
  selectedRecords: computed(() => rowSelection.selectedRows),
  setSelectKeys,
  reloadTable: () => {},
  scrollTo: (top, left) =>
    tableRef.value?.getTableBodyContainer()?.scrollTo(left, top),
})
</script>
<style lang="scss">
.yexiao {
  // &.flex {
  height: 100%;
  display: flex;
  flex-direction: column;
  // }
  // overflow: hidden;
  .chery-search {
    flex-grow: 0;
    flex-shrink: 1;
  }
}
#main-view-card {
  .ant-card-body {
    margin-top: 0 !important;
  }
}
.ant-modal:has(#main-view-card) {
  .ant-card {
    border: 0px !important;
  }
}
.dynamic-table {
  flex-grow: 1;
  flex-shrink: 1;
  overflow: hidden;
  .ant-card-body {
    padding: 0;
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .dynamic-table__header {
    display: flex;
    justify-content: space-between;
    line-height: 32px;
    padding: 12px 16px;
    .dynamic-table__header__left {
      display: flex;
      font-size: 16px;
      > span {
        margin-right: 8px;
      }
    }
  }
  .dynamic-table-container {
    margin-right: 16px;
    margin-left: 16px;
    .dynamic-table__extend {
      margin-left: 0px;
      margin-right: 0px;
    }
    .dynamic-table__body {
      margin-right: 0px;
      margin-left: 0px;
    }
  }
  .dynamic-table__extend {
    margin: 0 16px 12px;
  }
  .dynamic-table__body {
    flex-grow: 1;
    flex-shrink: 1;
    margin: 0 16px;
    overflow: auto;
  }
  .surely-table-wrapper {
    border: 1px solid #e5e7eb;
  }
  .surely-table-header,
  .surely-table-header-cell {
    height: 44px !important;
  }
}
.custom-table-cell {
  user-select: none;
  &.custom-table-cell-range-selected {
    background-color: #ffe7e6 !important;
  }
  &.custom-table-cell-range-selected-top {
    border-top: 1px solid #d0021b !important;
  }
  &.custom-table-cell-range-selected-bottom {
    border-bottom: 1px solid #d0021b !important;
  }
  &.custom-table-cell-range-selected-left {
    border-left: 1px solid #d0021b !important;
  }
  &.custom-table-cell-range-selected-right {
    border-right: 1px solid #d0021b !important;
  }
}
.ant-table-cell-fix-right-first {
  // transform: translateX(-1px);
  + .ant-table-cell-fix-right {
    // transform: translateX(1px);
  }
}
.table-header-btn {
  border-radius: 2px;
  height: 32px;
  padding: 0 8px;
}
@import url('../dynamic-common/scss/fontStyle.scss');
@import url('../dynamic-common/scss/pagerStyle.scss');
// @import url('../dynamic-common/scss/commonStyle.scss');
</style>
