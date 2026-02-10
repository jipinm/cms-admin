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
    <!-- {{ tableComponentName }} -->
    <div class="dynamic-table__header" v-if="!hideHeader">
      <div class="dynamic-table__header__left">
        <template v-if="!hideTitle">
          <span>{{ tableTitle || '数据列表' }}</span>
          <ColumnSettingIcon
            @click="columnSettingRef?.handleIconClick"
            v-if="!hideIcon"
          ></ColumnSettingIcon>
        </template>
      </div>
      <div class="dynamic-table__header__right">
        <div class="dynamic-table__header__menu-right">
          <template v-for="(menu, index) in headerOps" :key="index">
            <!-- 自定义按钮，需要传的参数是选中的所有数据的key，所有选中的key是需要前端维护的，但是选中数据不一定 -->
            <component
              :is="menu.component"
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
    <ColumnSetting
      ref="columnSettingRef"
      :hideIcon="true"
      :columns="columns"
      @init="onColumnsInit"
      :tableKey="tableKey"
    ></ColumnSetting>
    <div
      style="border-bottom: 1px solid #f0f0f0; margin: 0 -16px 12px -16px"
      v-if="!hideHeader && !hideTitle && hasLine"
    ></div>
    <div class="dynamic-table-container" :version="VERSION">
      <div
        class="dynamic-table__extend"
        v-if="!hideSelectInfo && selectType == 'checkbox' && !disableSelect"
      >
        <slot name="alert">
          <AlertBar
            @clear="clearSelect"
            :showButton="rowSelection.selectedRowKeys.length > 0"
          >
            已选择 {{ rowSelection.selectedRowKeys.length }} /
            {{ myPage.total }} 条数据{{ selectOtherMessage }}
          </AlertBar>
        </slot>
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
        <div class="form-table" :class="{ speCialStyle: type == 'mbomTable' }">
          <a-form ref="scFormRef" :model="tableData">
            <component
              ref="tableRef"
              v-if="showIt"
              id="myTable"
              :class="`${tableClass} customeTable`"
              :data-source="tableData"
              :columns="myColumns"
              :rowKey="rowKey"
              :row-selection="disableSelect ? undefined : rowSelection"
              :pagination="false"
              class="yexiao-table customeTable"
              :is="tableComponentName"
              :key="tableKey"
              :loading="loading"
              :bordered="false"
              :seq="seq"
              :custom-header-row="customHeaderRow"
              :xVirtual="xVirtual"
              :rangeSelection="true"
              size="small"
              :rowHeight="cellSize.height"
              :bodyCellHeight="cellHeight"
              v-bind="$attrs"
              :customCell="performanceCustomCell"
              :getRecordIndex="getRecordIndex"
              :pageObj="pageObj"
              :hasSummary="hasSummary"
              :dbClickSelect="dbClickSelect"
              @change="tableChange"
              @resizeColumn="handleResizeColumn"
              @rowDbclick="handleDbclick"
            >
              <template #headerCell="{ column }">
                <template v-if="column.key === 'PLUS'">
                  <a-button
                    type="default"
                    shape="default"
                    :icon="h(PlusOutlined)"
                    @click="rowAdd"
                  />
                </template>
                <template v-else>
                  <span :className="showStar(column)">{{ column.title }}</span>
                </template>
              </template>
              <template #bodyCell="{ column, index, record }">
                <template v-if="column.key === 'PRE'">
                  <div>{{ index + 1 }}</div>
                </template>
                <template v-if="column.key === 'PLUS'">
                  <div>{{ index + 1 }}</div>
                </template>
                <template v-if="column.key === 'OPTION'">
                  <a-space>
                    <a-button
                      class="optBtn"
                      v-if="
                        column.btns.includes('add') &&
                        !(record._btns && !record._btns.includes('add'))
                      "
                      type="default"
                      :icon="h(PlusOutlined)"
                      @click="rowAdd(index)"
                    />
                    <a-button
                      class="optBtn"
                      v-if="
                        column.btns.includes('delete') &&
                        !(record._btns && !record._btns.includes('delete'))
                      "
                      type="default"
                      :icon="h(MinusOutlined)"
                      @click="rowDel(record, index)"
                    />
                  </a-space>
                </template>
                <template v-if="column.type === 'operations'">
                  <div class="main-table-operations" ref="optCellRef">
                    <div
                      v-for="(opt, index) in operations"
                      :key="index"
                      :index="index"
                      class="total-opt"
                    >
                      <template v-if="!opt.disabled || opt.disabled !== true">
                        <!-- 预设按钮，link样式，点击之后直接发送信号 -->
                        <a-button
                          :key="opt.key"
                          type="link"
                          size="small"
                          v-if="!opt.isCustome"
                          v-permission="opt.permission"
                          @click="emits(opt.emitName, record)"
                        >
                          {{ opt.optionName }}
                        </a-button>
                        <!-- 自定义行内按钮 -->
                        <component
                          :key="opt.key + 'custome'"
                          :is="opt.component"
                          v-bind="opt.attrs ? opt.attrs(record) : {}"
                          v-on="opt.ons ? opt.ons(record, emits) : {}"
                          v-permission="opt.permission"
                          v-else
                          >{{ opt.text ? opt.text(record) : '' }}</component
                        >
                      </template>
                    </div>
                  </div>
                </template>
                <template v-if="column.key === 'DRAG'">
                  <a-space>
                    <HolderOutlined
                      v-if="
                        !column.text || typeof column.text(record) === 'number'
                      "
                      :class="`move move${_uniqueId}`"
                    />
                    <span v-if="column.text">{{ column.text(record) }}</span>
                  </a-space>
                </template>
                <slot
                  name="column"
                  :column="column"
                  :index="index"
                  :record="record"
                />
                <template v-for="(col, idx) in columns" :key="idx">
                  <template
                    v-if="
                      column.key === col.key &&
                      !column.isCustome &&
                      !keyWords.includes(column.key)
                    "
                  >
                    <a-form-item
                      :rules="column.rules ? column.rules : []"
                      :name="[index, column.key]"
                      class="form-table-validate-item"
                      v-if="col.type !== 'text' && !view"
                    >
                      <template v-if="col.component && !view">
                        <component
                          :is="col.component"
                          v-model:[col.value]="record[column.key]"
                          v-bind="col.attrs ? col.attrs(record) : {}"
                          v-on="col.ons ? col.ons(record) : {}"
                          :placeholder="'请输入' + col.title"
                        />
                      </template>
                      <template v-else>
                        <span v-if="col.options && col.options.length !== 0">
                          <template v-if="record[column.key]">
                            {{
                              col.options.find(
                                (item) =>
                                  item.value === String(record[column.key])
                              )?.label
                            }}
                          </template>
                        </span>
                        <template v-else>
                          <span
                            v-if="
                              col.attrs &&
                              col.attrs(record).options &&
                              col.attrs(record).options.length !== 0
                            "
                          >
                            {{
                              judgeLabel(
                                col.attrs(record).options,
                                record[column.key]
                              )
                            }}
                          </span>
                          <span v-else>{{
                            column.text
                              ? column.text(record)
                              : record[column.key]
                          }}</span>
                        </template>
                      </template>
                    </a-form-item>
                    <template v-else>
                      <span v-if="col.options && col.options.length !== 0">
                        <template v-if="record[column.key]">
                          {{
                            col.options.find(
                              (item) =>
                                item.value === String(record[column.key])
                            )?.label
                          }}
                        </template>
                      </span>
                      <template v-else>
                        <span
                          v-if="
                            col.attrs &&
                            col.attrs(record).options &&
                            col.attrs(record).options.length !== 0
                          "
                        >
                          {{
                            judgeLabel(
                              col.attrs(record).options,
                              record[column.key]
                            )
                          }}
                        </span>
                        <span v-else>{{
                          column.text ? column.text(record) : record[column.key]
                        }}</span>
                      </template>
                    </template>
                  </template>
                </template>
              </template>
            </component>
          </a-form>
        </div>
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
        <template
          v-if="myPage !== false && modelValue.length != 0 && !hidePage"
        >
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
  <BottomOptions
    :isShow="rowSelection.selectedRowKeys.length > 0 && bottomOps.length > 0"
  >
    <a-space>
      <template v-for="(i, k) in bottomOps" :key="k">
        <!-- 自定义按钮，需要传的参数是选中的所有数据的key，所有选中的key是需要前端维护的，但是选中数据不一定 -->
        <component
          :is="i.component"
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
  <CopyOutlined
    @click="handleColSelect"
    v-show="colSelectBtnVisible"
    id="col-select-btn"
    :style="colSelectBtnStyle"
    v-on="btnEvents"
  />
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
  useSlots,
} from 'vue'
import { useRouter } from 'vue-router'

import cryptoJs from 'crypto-js'
import { cloneDeep, uniqueId } from 'lodash'
import _ from 'lodash'

import { CopyOutlined } from '@ant-design/icons-vue'

import ColumnSetting from '../dynamic-common/components/ColumnSetting.vue'

import MenuRight from '../dynamic-common/components/MenuRight.vue'
import AlertBar from '../dynamic-common/components/AlertBar.vue'
import BodyCell from '../dynamic-common/components/BodyCell.vue'
import { VERSION } from '../../src/version'
import BottomOptions from '../components/BottomOptions.vue'
import ColumnSettingIcon from '../icons/tableConfigIcon'

// import PerformanceTable from '../surly-table'
// import '../surly-table/index.less'

import PerformanceTable, { ROW_OPERATION_KEY } from '../performance-table'
// import PerformanceTable from '../table'

import { isNumber } from 'lodash'

const slots = useSlots()

const props = defineProps({
  // 表格数据
  modelValue: {
    type: Array,
    default: () => [],
  },
  // 无数据时的提示语
  placeholder: {
    type: String,
    // default: '暂无数据'
  },
  columns: {
    type: Array,
    default: () => [],
  },
  rowKey: {
    type: String,
    default: 'id',
  },
  // 是否是查看模式
  view: {
    type: Boolean,
    default: false,
  },
  // 是否给添加增加校验逻辑
  isLimitOpts: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: '',
  },
  isCalculate: {
    // 是否计算表格高度，感觉类似一个固定高度
    type: Boolean,
    default: false,
  },

  tableTitle: {
    type: String,
    // default: '',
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
    default: true,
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
    default: true,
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
  pageObj: {
    type: Object,
    default: false,
  },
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
    default: '500px',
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
    default: 0,
  },
  staySroll: {
    type: Boolean,
    default: false,
  },
  optCanFold: {
    type: Boolean,
    default: true,
  },
  autoColumnWidth: {
    type: Boolean,
    default: false,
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
  bodyCellHeight: {
    type: Number,
    default: 46,
  },
  hasSummary: {
    type: Boolean,
    default: false,
  },
  dbClickSelect: {
    type: Boolean,
    default: false,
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
    setColumnWidth(props.modelValue)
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

const emits = defineEmits([
  'pageChange',
  'tableChange',
  'onSelect',
  'update:modelValue',
  'delete',
])

provide('emits', emits)

const headerOps2 = computed(() => props.headerOps)

const tableComponentName = computed(() => {
  return props.table || props.performance ? PerformanceTable : 'a-table'
})

const router = useRouter()
const tableKey = (() => {
  return `column_${router.currentRoute.value.fullPath}_${cryptoJs.MD5(
    props.columns.map((v) => v.dataIndex).join('')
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
      item.dataIndex = item.dataIndex || item.key
      item.key = item.dataIndex
      item.fieldStatue = 'show'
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
          key: 'operations',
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
  () => props.columns,
  () => {
    _columns.value = props.columns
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
  return data.map((item, index) => {
    item.key = `${item.id}_${index}_${props.pageObj.pageSize}_${props.pageObj.current}`
    return item
  })
}
const tableData = ref([])
const tableRef = ref(null)
const reloadData = async (newVal) => {
  await nextTick()
  // 需要重置maxOptCellWidth
  maxOptCellWidth.value = 62
  newVal.map((v, i) => {
    props.recordPreProcess(v, i)
  })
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
    tableData.value = newVal
    syncCurrentPage()
  }
  // 更新data后，需要根据stay属性决定是否保持滚动高度
  if (props.staySroll) {
    setTimeout(() => {
      tableRef.value
        .getTableBodyContainer()
        .scrollTo(oldScrollLeft, oldScrollTop)
    })
    setTimeout(() => {
      emits('updateColumnProp')
    })
  }
  // 更新times
  tableRef.value.resetTimes()
}
const asyncReloadData = (newVal) => {
  nextTick(() => {
    reloadData(newVal)
  })
}
watch(
  () => props.modelValue,
  (newVal) => {
    try {
      reloadData(newVal)
    } catch (error) {
      console.log(error)
      asyncReloadData(newVal)
    }
  },
  { deep: false, immediate: true }
)
onActivated(() => reloadData(props.modelValue))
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
watch(
  () => props.searchForm,
  (newVal, oldVal) => {
    if (!_.isEqual(newVal, oldVal)) {
      clearSelect()
    }
  },
  { deep: true }
)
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
const maxH = computed(() => {
  // 在tableHeight和tableMaxHeight中选择，fix-bottom优先于tableMaxHeight优先于tableHeight，
  if (props.tableMaxHeight === '' && props.tableHeight !== 'fix-bottom')
    return props.tableHeight
  else if (props.tableHeight === 'fix-bottom') return tableHeight2.value
  else return props.tableMaxHeight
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
    props.modelValue,
    props.tableHeight,
    tableData.value,
    cellHeight.value,
    maxH.value,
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
        tableBodyStyle.value = `<style>.${tableClass} .p-table-body { height: min(${h}, ${dataHeight(tableData.value.length)}) !important; }</style>`
      }
      // 无h，有min
      if (h === '' && props.tableMinHeight !== '') {
        tableBodyStyle.value = `<style>.${tableClass} .p-table-body { height: max(${props.tableMinHeight}, ${dataHeight(tableData.value.length)}) !important; }</style><style></style>`
      }
      // 有h，有min
      if (h !== '' && props.tableMinHeight !== '') {
        tableBodyStyle.value = `<style>.${tableClass} .p-table-body { height: min(${h}, ${dataHeight(tableData.value.length)}) !important; min-height: ${props.tableMinHeight} !important; }</style>`
      }
    })
    setTimeout(() => {
      if (maxH.value === 'fit-content') {
        tableBodyStyle.value = `<style>.${tableClass} .p-table-body { height: ${dataHeight(tableData.value.length)} !important; }</style>`
      }
    })
    setTimeout(() => {
      // 数据为空的情况
      if (props.modelValue.length === 0) {
        tableBodyStyle.value = `<style>.${tableClass} .p-table-body { height: 166px !important; }</style>`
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
  const tableContainer = document.querySelector(`.${tableClass} .p-table-body`)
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
  tableRef.value = null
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

/*********** formTable相关 ***********/
import {
  HolderOutlined,
  PlusOutlined,
  MinusOutlined,
} from '@ant-design/icons-vue'
import Sortable from 'sortablejs'
import { h, nextTick } from 'vue'
const scFormRef = ref()
const columnSettingRef = ref(null)
const keyWords = ['PRE', 'PLUS', 'DRAG', 'OPTION']

const judgeLabel = (options, value) => {
  const element = options.value.find((item) => item.value === value)
  if (element) {
    return element.label
  } else {
    return value
  }
}

const showStar = (column) => {
  if (column.rules && column.rules.length > 0) {
    return column.rules.findIndex((item) => item.required) !== -1 ? 'star' : ''
  }
  return ''
}

const formData = computed({
  get() {
    return props.modelValue
  },
  // 写入值
  set(newVal) {
    emits('update:modelValue', newVal)
  },
})

// const reColumns = computed(() => {
//   const list = []
//   props.columns.forEach((column, index) => {
//     // 查看模式
//     // 查看模式不显示规则 key不包含在keyWords中
//     if (!(props.view && keyWords.includes(column.key))
//       // 编辑模式不显示规则 viewDisable等于false
//       && !(!props.view && column.viewDisable)) {
//         const col = cloneDeep(column)
//         delete col.component
//         delete col.attrs
//         delete col.value
//         // delete col.width
//         // col.width = column.width || 100
//         list.push(col)
//     }
//   })
//   return list
// })

// 表格数据，用tableData

const _uniqueId = uniqueId()
const tableClass = 'myTable' + _uniqueId

const showIt = ref(true)
const rowDrop = () => {
  const tbody = document.querySelector(`.myTable${_uniqueId} tbody`)
  Sortable.create(tbody, {
    handle: `.move${_uniqueId}`,
    animation: 300,
    ghostClass: 'ghost',
    dragoverBubble: false,
    onUpdate: function ({ oldIndex, newIndex }) {
      oldIndex -= 1
      newIndex -= 1
      if (oldIndex === newIndex) {
        return
      }
      const curRow1 = tableData.value.splice(oldIndex, 1)[0]
      tableData.value.splice(newIndex, 0, curRow1)

      showIt.value = false
      nextTick(() => {
        showIt.value = true
        nextTick(() => {
          rowDrop()
        })
      })
    },
  })
}

const toAdd = (index) => {
  const temp = {}
  props.columns.forEach((column) => {
    if (!keyWords.includes(column.key)) {
      temp[column.key] = column.default || undefined
    }
  })
  if (index) {
    tableData.value.splice(index + 1, 0, temp)
  } else {
    tableData.value.push(temp)
  }
  rowDrop()
}

// 新增一行
const rowAdd = (index) => {
  if (props.isLimitOpts) {
    emits(
      'add',
      () => {
        toAdd(index)
      },
      tableData.value,
      index
    )
  } else {
    toAdd(index)
  }
}

/**
 * 删除一行
 * @param {Object} row - 要删除的行数据
 * @param {number} index - 要删除的行的索引
 */
const rowDel = (row, index) => {
  emits(
    'delete',
    () => {
      formData.value.splice(index, 1)
      reloadData(formData.value)
    },
    row
  )
}

const verify = () => {
  return new Promise((resolve, reject) => {
    scFormRef.value
      .validate()
      .then(async () => {
        resolve(true)
      })
      .catch((err) => {
        resolve(false)
        setTimeout(() => {
          tableRef.value.showValidateTooltip()
        })
      })
  })
}

let isExecuted = false
let runLastTime = new Promise((resolve) => {
  resolve(() => {
    if (!isExecuted) {
      isExecuted = true
      rowDrop()
    }
  })
})

watch(props, async (newVal) => {
  if (newVal.modelValue.length !== 0) {
    if (props.columns.map((item) => item.key).includes('DRAG')) {
      ;(await runLastTime)()
    }
  }
})
/*********** formTable相关（end） ***********/

const tableChange = (sorter) => {
  // 四个参数：page, filters, sorter, other
  if (!sorter.sorter)
    emits('tableChange', myPage.value, undefined, sorter, undefined)
  else {
    tableData.value.sort(sorter.sorter[sorter.order])
  }
}

defineExpose({
  rowDrop,
  verify,
  openSetting: () => {
    columnSettingRef.value.handleIconClick()
  },
  scFormRef,
  showValidateTooltip: () => tableRef.value.showValidateTooltip(),

  clearSelect,
  selectKeys: rowSelection,
  selectedRecords: computed(() => rowSelection.selectedRows),
  setSelectKeys,
  reloadTable: () => {},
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
.form-table-validate-item {
  .ant-form-item-explain-error {
    display: none;
  }
}
@import url('../dynamic-common/scss/fontStyle.scss');
@import url('../dynamic-common/scss/pagerStyle.scss');
// @import url('../dynamic-common/scss/commonStyle.scss');
</style>
<style lang="scss" scoped>
#main-view-card :deep(.ant-card-body) {
  padding: 0px;
}
.form-table {
  // width: calc(100% - 16px);
  width: 100%;
  // padding-left: 16px;
  padding-bottom: 12px;
  &.speCialStyle {
    margin-left: 0;
  }
  // overflow: auto;
  .form-table-handle {
    text-align: center;
    span {
      display: inline-block;
    }
    button {
      display: none;
    }
  }
  .hover-row {
    .form-table-handle-delete {
      span {
        display: inline-block;
      }
      button {
        display: none;
      }
    }
  }
  .move {
    font-size: 14px;
    margin-top: 3px;
    cursor: move;
  }
  // .optBtn {
  //   background-color: aqua;
  // }
  #myTable {
    .ant-table-thead .ant-table-cell {
      padding: 10px 16px !important;
    }
    .ant-form-item {
      margin-bottom: 0;
    }
    .ant-col {
      min-height: auto;
    }
    // :deep(.star::before) {
    //   display: flex;
    //   align-items: center;
    //   justify-content: center;
    //   margin-right: 4px;
    //   color: red;
    //   // font-weight: bold;
    //   font-size: 14px;
    //   // line-height: 1;
    //   content: '*';
    //   position: absolute;
    //   left: 1px;
    //   // transform: translateY(-50%);
    // }
  }
  // .ant-table-cell .star::before {
  //   position: absolute;
  //   left: 1px;
  //   top: 13px;
  // }
  :deep(.ant-table .ant-table-container .ant-table-tbody > tr:last-child > td) {
    border-bottom: none;
  }
}
</style>
