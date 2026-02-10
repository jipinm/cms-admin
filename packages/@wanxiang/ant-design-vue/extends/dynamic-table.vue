<template name="main-table">
  <!-- 表格上头有一行东西，包含显示选择多少数据，和自定义按钮（导出，新增等等） -->
  <!-- {{ props.column }} -->
  <!-- {{ state.column }} -->
  <!-- {{ showData }}
    {{ allData }} -->
  <!-- {{ loading }} -->
  <!-- {{ dragSelectKeys }} -->
  <!-- <div style="padding: 8px 0" v-bind="$attrs"></div> -->
  <!-- {{ tableHeight2 }} -->
  <!-- {{ rowSelection.selectedRowKeys }} -->
  <!-- <a-button @click="reload">重新加载</a-button> -->
  <a-card
    style="padding: 0; width: 100%"
    :class="cardClassName + ' main-view-table-card'"
  >
    <div class="dynamic-table-container" :version="VERSION">
      <div style="padding: 12px 0 12px 0">
        <a-row
          :gutter="[32, 0]"
          align="middle"
          v-if="!hideHeader"
          :wrap="false"
        >
          <a-col flex="auto">
            <div
              style="display: flex; align-items: center; gap: 8px"
              v-show="!hideTitle"
            >
              <span style="font-size: 16px; line-height: 24px">{{
                tableTitle || '数据列表'
              }}</span>
              <a-tooltip placement="top" destroyTooltipOnHide>
                <template #title>
                  <span>字段配置</span>
                </template>
                <div @click="openFieldsConfig">
                  <tableConfigIcon class="table-setup-icon" />
                </div>
              </a-tooltip>
            </div>
          </a-col>
          <slot></slot>
          <a-col
            flex="none"
            style="text-align: right"
            class="table-header-btns"
          >
            <template v-for="(i, k) in headerOps" :key="k">
              <!-- 自定义按钮，需要传的参数是选中的所有数据的key，所有选中的key是需要前端维护的，但是选中数据不一定 -->
              <component
                :is="i.component"
                v-bind="i.attrs ? i.attrs(rowSelection.selectedRowKeys) : {}"
                v-on="i.ons ? i.ons(rowSelection.selectedRowKeys, emit) : {}"
                v-permission="i.permission"
                class="table-header-btn"
                >{{
                  i.text ? i.text(rowSelection.selectedRowKeys) : ''
                }}</component
              >
            </template>
          </a-col>
          <!-- {{ $slots.default }} -->
        </a-row>
      </div>
      <div
        style="border-bottom: 1px solid #f0f0f0; margin: 0 -16px 12px -16px"
        v-if="!hideHeader && !hideTitle && hasLine"
      ></div>
      <div style="">
        <slot name="alert"></slot>
      </div>
      <a-row
        style="margin-bottom: 12px"
        v-if="!hideSelectInfo && selectType == 'checkbox' && !disableSelect"
      >
        <a-col :span="24">
          <a-alert
            type="info"
            style="
              background-color: rgba(8, 18, 37, 0.04);
              border-color: #f0f0f0;
              border-radius: 2px;
            "
          >
            <template #message>
              <a-row align="middle">
                <a-col flex="auto">
                  <span class="table-select-title"
                    >{{ selectTitle }}{{ selectOtherMessage }}</span
                  >
                </a-col>
                <a-col flex="none" style="height: 22px">
                  <a-button
                    @click="clearSelect"
                    type="link"
                    size="small"
                    class="table-select-clear"
                    v-if="rowSelection.selectedRowKeys.length > 0"
                    >取消选择</a-button
                  >
                </a-col>
              </a-row>
            </template>
          </a-alert>
          <!-- <a-alert message="Success Text" type="success" /> -->
        </a-col>
      </a-row>
      <div
        @mouseover="addCopy"
        @mouseleave="removeCopy"
        style="padding: 0 0 12px 0"
        :class="scrollClass"
      >
        <!-- 样式脚本 -->
        <div v-html="tableBodyStyle"></div>
        <a-table
          :key="tableKey"
          :data-source="showData"
          :columns="columnCopy"
          :row-selection="disableSelect ? undefined : rowSelection"
          :loading="mergedLoading"
          :pagination="pageObj"
          :bordered="false"
          :scroll="tableWidth"
          :class="randomName"
          :row-class-name="
            props.hasImg ? 'table-row table-row-img' : 'table-row'
          "
          :custom-header-row="customHeaderRow"
          v-bind="$attrs"
          size="small"
          @change="
            (a, b, c, d) =>
              c == undefined ? pageChange(a, b) : tableChange(a, b, c, d)
          "
          @resizeColumn="handleResizeColumn"
        >
          <template #bodyCell="{ text, column, record }">
            <div
              @mouseover="
                (event) => onOverField(record, column.dataIndex, text, event)
              "
              @mousedown="
                (event) => onDownField(record, column.dataIndex, text, event)
              "
              @mouseup="
                (event) => onUpField(record, column.dataIndex, text, event)
              "
              @mousemove="(event) => onMoveField(event)"
              style="
                user-select: none;
                height: 100%;
                display: flex;
                align-items: center;
              "
              :class="decideClass(record, column.dataIndex)"
            >
              <div v-if="column.type == 'boolean'">
                <chery-switch
                  v-model="record[column.dataIndex]"
                  :disabled="true"
                  style="user-select: none"
                />
              </div>
              <div v-else-if="column.type == 'input'">
                <span
                  v-if="record[column.dataIndex]?.trim?.() == ''"
                  :class="column.dataIndex"
                  >{{ '-' }}</span
                >
                <a-tooltip
                  v-else
                  v-model:open="record['_tooltipOpen' + column.dataIndex]"
                  trigger="contextmenu"
                  overlayClassName="mytable-tooltip-hint"
                  destroyTooltipOnHide
                >
                  <template #title>{{
                    decideShowStr(record[column.dataIndex], column.defaultValue)
                  }}</template>
                  <span
                    @mouseenter="(e) => showTooltip(e, record, column)"
                    @mouseleave="(e) => closeTooltip(e, record, column)"
                    :class="column.dataIndex"
                    >{{
                      decideShowStr(
                        record[column.dataIndex],
                        column.defaultValue
                      )
                    }}</span
                  >
                </a-tooltip>
              </div>
              <a-tooltip
                v-else-if="
                  ['date', 'rangeDate', 'singleDate'].includes(column.type)
                "
                v-model:open="record['_tooltipOpen' + column.dataIndex]"
                trigger="contextmenu"
                overlayClassName="mytable-tooltip-hint"
                destroyTooltipOnHide
              >
                <template #title>{{
                  translate(record[column.dataIndex], column, record)
                }}</template>
                <div
                  @mouseenter="(e) => showTooltip(e, record, column)"
                  @mouseleave="(e) => closeTooltip(e, record, column)"
                  :class="column.dataIndex"
                >
                  {{
                    column.valuetype == 'timestamp'
                      ? record[column.dataIndex] != null
                        ? dayjs(Number(record[column.dataIndex])).format(
                            column.format
                          )
                        : '-'
                      : record[column.dataIndex]
                  }}
                </div>
              </a-tooltip>
              <div
                v-else-if="column.type === 'select'"
                :class="column.dataIndex"
              >
                <a-tag
                  v-if="
                    (column.translate == undefined ||
                      column.translate == true) &&
                    column.options?.find(
                      (item) => item.value == record[column.dataIndex]
                    )
                  "
                  :color="
                    record[column.dataIndex] == (column.errorValue ?? 0)
                      ? 'red'
                      : 'green'
                  "
                  :class="`main-table-tag ${column.tagClass ? column.tagClass[record[column.dataIndex]] : ''} ${record[column.dataIndex] == (column.errorValue ?? 0) ? 'main-error' : 'main-normal'}`"
                  >{{
                    column.options?.find(
                      (item) => item.value == record[column.dataIndex]
                    )?.label
                  }}</a-tag
                >
                <view v-else>{{ record[column.dataIndex] ?? '-' }}</view>
              </div>
              <div
                v-else-if="column.type === 'operations'"
                style="display: flex; align-items: center"
                class="table-operations-cell-content"
              >
                <template v-for="opt in operations">
                  <template
                    v-if="
                      (!opt.disabled || opt.disabled !== true) &&
                      !optIsFolded(opt, record)
                    "
                  >
                    <!-- 预设按钮，link样式，点击之后直接发送信号 -->
                    <a-button
                      :key="opt.key"
                      type="link"
                      size="small"
                      v-if="!opt.isCustome"
                      v-permission="opt.permission"
                      @click="$emit(opt.emitName, record)"
                    >
                      {{ opt.optionName }}
                    </a-button>
                    <!-- 自定义行内按钮 -->
                    <component
                      :key="opt.key + 'custome'"
                      :is="opt.component"
                      v-bind="opt.attrs ? opt.attrs(record) : {}"
                      v-on="opt.ons ? opt.ons(record, emit) : {}"
                      v-permission="opt.permission"
                      v-else
                      >{{ opt.text ? opt.text(record) : '' }}</component
                    >
                  </template>
                </template>
                <template v-if="optHasFolded(operations, record)">
                  <a-popover
                    trigger="click"
                    placement="bottomRight"
                    :class="'my-opts-popover'"
                    :visible="record._optsPopoverVisible"
                  >
                    <template #content>
                      <div
                        v-for="opt in operations"
                        @click="record._optsPopoverVisible = false"
                        :key="opt.key"
                      >
                        <template v-if="optIsFolded(opt, record)">
                          <a-row :key="opt.key" id="main-table-opts-content">
                            <!-- 预设按钮，link样式，点击之后直接发送信号 -->
                            <a-button
                              :key="opt.key"
                              type="link"
                              size="small"
                              v-if="!opt.isCustome"
                              v-permission="opt.permission"
                              @click="$emit(opt.emitName, record)"
                            >
                              {{ opt.optionName }}
                            </a-button>
                            <!-- 自定义行内按钮 -->
                            <component
                              :key="opt.key + 'custome'"
                              :is="opt.component"
                              v-bind="opt.attrs ? opt.attrs(record) : {}"
                              v-on="opt.ons ? opt.ons(record, emit) : {}"
                              v-permission="opt.permission"
                              v-else
                              >{{ opt.text ? opt.text(record) : '' }}</component
                            >
                          </a-row>
                        </template>
                      </div>
                    </template>
                    <tableRowOptMoreIcon
                      tabindex="4"
                      @click="(e) => switchOptsPopover(record, tableData, e)"
                    />
                  </a-popover>
                </template>
              </div>
              <!-- 自定义字段显示 -->
              <div v-else-if="column.component">
                <a-tooltip
                  v-model:open="record['_tooltipOpen' + column.dataIndex]"
                  trigger="contextmenu"
                  overlayClassName="mytable-tooltip-hint"
                  destroyTooltipOnHide
                >
                  <template #title>{{
                    translate(record[column.dataIndex], column, record)
                  }}</template>
                  <component
                    :is="column.component"
                    v-model:value="record[column.dataIndex]"
                    v-bind="column.attrs ? column.attrs(record) : {}"
                    v-on="column.ons ? column.ons(record, emit) : {}"
                    v-permission="column.permission"
                    @mouseenter="(e) => showTooltip(e, record, column)"
                    @mouseleave="(e) => closeTooltip(e, record, column)"
                    :class="column.dataIndex"
                    >{{ column.text ? column.text(record) : '-' }}</component
                  >
                </a-tooltip>
              </div>
              <div v-else>{{ text }}</div>
            </div>
          </template>
        </a-table>
      </div>
    </div>
    <!-- {{ pageObj }} -->
    <div style="">
      <slot name="bottomAlert"></slot>
    </div>
    <a-pagination
      v-if="pageObj !== false && dataSet.length != 0 && !hidePage"
      v-model:current="pageObj.current"
      v-model:page-size="pageObj.pageSize"
      :page-size-options="pageSizeOptions"
      show-quick-jumper
      show-size-changer
      show-less-items
      :total="pageObj.total"
      :show-total="() => `共计 ${pageObj.total} 条`"
      @change="pageChange"
      style="float: right; margin-top: 10px; margin-right: 10px"
      class="main-table-pagination"
    />
  </a-card>

  <FieldsConfig
    v-model:open="fieldsConfigOpen"
    :fields="state.column"
    @save="fieldsConfigSave"
  />
  <teleport to="#app">
    <!-- 复制按钮 -->
    <!-- <a-button
      size="small"
      @click="copyTable"
      v-show="showCopyBtn"
      id="myButton"
      :style="copyBtnStyle"
      v-if="false"
      >复制</a-button
    > -->
    <!-- 复制全列按钮 -->
    <CopyOutlined
      @click="copyCol"
      v-show="showCopyBtn2"
      id="myButton"
      :style="copyBtnStyle2"
      @mouseover="showCopyBtn2 = true"
      @mouseleave="showCopyBtn2 = false"
    />
    <!-- <a-button
      size="small"
      @click="copyCol"
      v-show="showCopyBtn2"
      id="myButton"
      :style="copyBtnStyle2"
      @mouseover="showCopyBtn2 = true"
      @mouseleave="showCopyBtn2 = false"
      >复制全列</a-button
    > -->
  </teleport>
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
              ? i.ons(rowSelection.selectedRowKeys, emit, selectedRecords)
              : {}
          "
          v-permission="i.permission"
          class="table-header-btn"
          >{{ i.text ? i.text(rowSelection.selectedRowKeys) : '' }}</component
        >&nbsp;
      </template>
    </a-space>
  </BottomOptions>
  <!-- toolTip -->
</template>
<script setup name="main-table">
import {
  ref,
  onMounted,
  onUnmounted,
  reactive,
  computed,
  watch,
  useSlots,
  useAttrs,
  onDeactivated,
} from 'vue'
import { useRouter } from 'vue-router'
import dayjs from 'dayjs'
import cryptoJs from 'crypto-js'
import _ from 'lodash'
import CherySwitch from '../libs/switch.vue'
import FieldsConfig from './fields-config.vue'
import tableConfigIcon from './icons/tableConfigIcon.vue'
import { EllipsisOutlined, CopyOutlined } from '@ant-design/icons-vue'
import tableRowOptMoreIcon from './icons/tableRowOptMoreIcon.vue'
import BottomOptions from './components/BottomOptions.vue'
import { message } from 'ant-design-vue'
import { VERSION } from '../src/version'
// import $ from 'jquery'
// import { res } from './utils/data'
const slots = useSlots()
const attrs = useAttrs()
const props = defineProps({
  column: {
    type: Array,
    default: () => [],
  },
  operations: {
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
  // fetchList，传入queryForm，传出data
  fetchlist: {
    type: Function,
    default: () => {
      return () => {}
    },
  },
  searchForm: {
    type: Object,
    default: () => {
      return {}
    },
  },
  dataSet: {
    type: Array,
    default: () => [],
  },
  pageObj: {
    type: Object,
    default: () => {
      return {}
    },
  },
  loading: {
    type: Boolean,
    default: false,
  },
  hasImg: {
    type: Boolean,
    default: false,
  },
  cellHeight: {
    type: Number,
    default: 40,
  },
  tableHeight: {
    type: [Number, String],
    default: 500,
  },
  uniqueKeyName: {
    type: String,
    default: '',
  },
  pageSizeOptions: {
    type: Array,
    // default: () => [10, 20, 50, 100, 200]
    default: () => ['10', '20', '50', '100', '200', '500'],
    // default: () => [10, 20, 50, 100, 200, 500]
  },
  hideHeader: {
    type: Boolean,
    default: false,
  },
  dataIsTree: {
    type: Boolean,
    default: false,
  },
  disableSelect: {
    type: Boolean,
    default: false,
  },
  selectType: {
    type: String,
    default: 'checkbox',
  },
  tableTitle: {
    type: String,
    // default: ''
  },
  optColumnWidth: {
    type: Number,
    default: 200,
  },
  fixBottomValue: {
    type: Number,
    default: undefined,
  },
  hidePage: {
    type: Boolean,
    default: false,
  },
  hideSelectInfo: {
    type: Boolean,
    default: false,
  },
  selectOtherMessage: {
    type: String,
    default: '',
  },
  tableMaxHeight: {
    type: String,
    default: '',
  },
  hasLine: {
    type: Boolean,
    default: true,
  },
  tableMinHeight: {
    type: String,
    default: '44px',
  },
  hideTitle: {
    type: Boolean,
    default: false,
  },
})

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

const configSpan = computed(() => {
  return rowSelection.selectedRowKeys.length > 0 ? 2 : 0
})
// const buttonSpan = ref(24)
const slotSpan = computed(() => {
  return slots.default ? 5 : 0
})
const buttonSpan = computed(() => 24 - slotSpan.value - configSpan.value)

const showCopyBtn = ref(false)
const showCopyBtn2 = ref(false)
const copyBtnStyle = ref({})
const copyBtnStyle2 = ref({})

// 这里不定义需要发送信号的名称，也能发送自定义信号
const emit = defineEmits(['onSelect', 'pageChange', 'tableChange'])

const queryForm = ref(props.searchForm)
const addQueryForm = reactive({})
const state = reactive({
  loading: false,
  column: [],
})
const pageObj = reactive(props.pageObj)
// 虚拟滚动情况下，勾选逻辑需要大改
const rowSelection = reactive({
  selectedRowKeys: [],
  type: props.selectType,
  selectedKeysInPage: [],
  isSelectAll: false,
  onChange: function (newKeys) {},
  getCheckboxProps: (record) => ({
    disabled: record.canNotSelect,
  }),
  columnWidth: '48px',
  // 不能再依赖onChange函数，而需要从onSelect和onSelectAll入手
  onSelect: function (record, selected, selectedRows, nativeEvent) {
    // console.log('record, selected, selectedRows, nativeEvent', record, selected, selectedRows, nativeEvent)
    // 先删掉对应的key（单选时，需要清空所有key）
    // debugger
    if (props.selectType === 'radio') {
      rowSelection.selectedRowKeys = []
    } else {
      rowSelection.selectedRowKeys = rowSelection.selectedRowKeys.filter(
        (item) => item !== record.key
      )
    }
    if (selected) {
      rowSelection.selectedRowKeys.push(record.key)
    }
    setSelectDatas(rowSelection.selectedRowKeys)
    emit('onSelect', rowSelection.selectedRowKeys, selectedRecords.value)
  },
  onSelectAll: function (selected, selectedRows, changeRows) {
    // const keysInthisPage = tableData.value.map((item) => {
    //   if (!item.canNotSelect) return item.key
    // })
    const keysInthisPage = tableData.value
      .filter((item) => !item.canNotSelect)
      .map((item) => item.key)
    // 先删除本页数据，再添加勾选的本页数据
    rowSelection.selectedRowKeys = rowSelection.selectedRowKeys.filter(
      (item) => !keysInthisPage.includes(item)
    )
    if (selected) {
      keysInthisPage.forEach((key) => rowSelection.selectedRowKeys.push(key))
    }
    setSelectDatas(rowSelection.selectedRowKeys)
    emit('onSelect', rowSelection.selectedRowKeys, selectedRecords.value)
  },
})
const router = useRouter()
// 唯一标识
let key = ''
const fieldsConfigOpen = ref(false)
const tableKey = ref(1)

const selectTitle = computed(() => {
  return `已选择 ${rowSelection.selectedRowKeys.length || 0}/${pageObj.total || 0} 条数据`
})

const optIsFolded = (opt, record) => {
  if (opt.isFolded) return opt.isFolded
  if (opt.isFoldedFn) return opt.isFoldedFn(record)
  return false
}

const optHasFolded = (operations, record) => {
  if (operations.some((item) => item.isFolded)) return true
  if (operations.some((item) => item.isFoldedFn && item.isFoldedFn(record)))
    return true
  return false
}

// 监听并设置tableData
const tableData = ref([])
const showData = ref([])
const calcWidthTimer = ref(null)
let VIRTUAL_PAGE_SIZE = 25 // 每页固定显示20条数据
watch(
  () => props.tableHeight,
  (newVal) => {
    if (newVal == 'fit-content') VIRTUAL_PAGE_SIZE = 500
  },
  { immediate: true }
)
let virtualPageIndex = 0 // 当前虚拟分页索引
let allData = [] // 存储所有数据
let lastScrollTop = 0 // 记录上次滚动位置
// 标记是否是通过API请求更新的数据
const isApiUpdate = ref(false)
watch(props, (newVal) => {
  // 如果是API请求，先设置loading状态
  if (isApiUpdate.value) {
    state.loading = true
  }

  allData = newVal.dataSet
  tableData.value = allData
  setKeys()
  setSelectDatas(rowSelection.selectedRowKeys)
  setShowData()
  emit('onSelect', rowSelection.selectedRowKeys, selectedRecords.value)

  // 只在API请求、切换页码或改变size时才计算列宽
  // if (isApiUpdate.value) {
  clearTimeout(calcWidthTimer.value)
  calcWidthTimer.value = setTimeout(() => {
    // 使用reduce替代forEach来优化性能
    const operations = document.querySelectorAll(
      `.${preName} .table-operations-cell-content`
    )
    let maxWidth = 0
    operations.forEach((item) => {
      if (item.scrollWidth > maxWidth) maxWidth = item.scrollWidth
    })
    optColumnWidthAuto.value = Math.max(maxWidth + 20, 100)
    const optColumn = state.column.find(
      (item) => item.dataIndex == 'operations'
    )
    if (optColumn) optColumn.width = optColumnWidthAuto.value
  })
  // }

  setTimeout(() => {
    if (props.tableHeight == 'fix-bottom') caculateHeight()
  })

  // 延迟重置标记和loading状态，确保loading效果可见
  setTimeout(() => {
    isApiUpdate.value = false
    if (!props.loading) {
      state.loading = false
    }
  }, 300)
})

watch(
  () => showData.value,
  () => {
    clearTimeout(calcWidthTimer.value)
    calcWidthTimer.value = setTimeout(() => {
      // 使用reduce替代forEach来优化性能
      const operations = document.querySelectorAll(
        `.${preName} .table-operations-cell-content`
      )
      let maxWidth = 0
      operations.forEach((item) => {
        if (item.scrollWidth > maxWidth) maxWidth = item.scrollWidth
      })
      optColumnWidthAuto.value = Math.max(maxWidth + 20, 100)
      const optColumn = state.column.find(
        (item) => item.dataIndex == 'operations'
      )
      if (optColumn) optColumn.width = optColumnWidthAuto.value
    })
  }
)

// table数据长度为0时，不进行scroll
const tableWidth = computed(() => {
  let totalWidth = 0
  props.column.forEach((item) => {
    const width = item.width || 120
    totalWidth += width
  })
  return {
    x: totalWidth + lastColumnWidth.value,
    y:
      tableHeight2.value == 'fit-content'
        ? undefined
        : tableData.value.length > 0
          ? tableHeight2.value
          : undefined,
  }
})

// 添加防止循环触发的标志位
let isResettingScroll = false

// 触底次数记录
let bottomCount = 0
let upCount = 0
const scrollTreshold = 4
const virtualScroll = (e) => {
  if (isResettingScroll) return

  const myTableWindow = document.querySelector(
    `.${preName} .ant-table-container .ant-table-body`
  )
  if (!myTableWindow) return

  const { scrollTop, clientHeight, scrollHeight } = myTableWindow
  const threshold = 50
  const currentScrollTop = scrollTop

  // 精确计算滚动方向
  const scrollDelta = currentScrollTop - lastScrollTop
  const isScrollingDown = scrollDelta > 0
  const isScrollingUp = scrollDelta < 0

  // 更新滚动位置记录
  lastScrollTop = currentScrollTop

  // 内容不足一屏时不触发
  if (scrollHeight <= clientHeight) return

  // 精确触底判断
  const isAtBottom = currentScrollTop + clientHeight >= scrollHeight - threshold
  if (isAtBottom && isScrollingDown) {
    bottomCount++
    if (bottomCount <= scrollTreshold) return
    bottomCount = 0
    const nextPageIndex = virtualPageIndex + 1
    const nextPageStart = nextPageIndex * VIRTUAL_PAGE_SIZE

    // 只有在不是最后一页时才触发
    if (nextPageStart < allData.length) {
      isResettingScroll = true
      setTimeout(() => {
        virtualPageIndex = nextPageIndex
        setShowData(false) // 不重置滚动位置，保持在底部
        setTimeout(() => {
          isResettingScroll = false
        }, 10)
      }, 50)
    }
  }

  // 向上滚动处理
  const isAtTop = currentScrollTop <= threshold
  if (isAtTop && isScrollingUp) {
    upCount++
    if (upCount <= scrollTreshold) return

    upCount = 0
    const prevPageIndex = virtualPageIndex - 1

    // 只有在不是第一页时才触发
    if (prevPageIndex >= 0) {
      isResettingScroll = true
      setTimeout(() => {
        virtualPageIndex = prevPageIndex
        setShowData(false) // 不重置滚动位置，保持在底部
        setTimeout(() => {
          isResettingScroll = false
        }, 10)
      }, 50)
    }
  }
}

// virtualScroll2，针对无法滚动的情况（如：表格高度大于加载数据的高度）
const virtualScroll2 = (e) => {
  if (state.loading) return
  if (e.shiftKey === true || e.ctrlKey === true) return
  const threshold = 0
  const myTableWindow = document.querySelector(
    `.${preName} .ant-table-container .ant-table-body`
  )
  if (!myTableWindow) return

  const { scrollTop, clientHeight, scrollHeight } = myTableWindow
  const currentScrollTop = scrollTop

  // 向下滚动处理
  const isAtBottom = currentScrollTop + clientHeight >= scrollHeight - threshold
  isScrollingDown = e.deltaY > 0
  if (isAtBottom && isScrollingDown) {
    bottomCount++
    if (bottomCount <= scrollTreshold) return

    bottomCount = 0
    const nextPageIndex = virtualPageIndex + 1
    const nextPageStart = nextPageIndex * VIRTUAL_PAGE_SIZE

    // 只有在不是最后一页时才触发
    if (nextPageStart < allData.length) {
      isResettingScroll = true
      // 前端分页不显示loading
      if (isApiUpdate.value) {
        state.loading = true
      }
      setTimeout(() => {
        virtualPageIndex = nextPageIndex
        setShowData(false) // 不重置滚动位置，保持在底部
        setTimeout(() => {
          isResettingScroll = false
          if (isApiUpdate.value) {
            state.loading = false
          }
        }, 10)
      }, 50)
    }
  }

  // 向上滚动处理

  const isAtTop = currentScrollTop <= threshold
  if (isAtTop && e.deltaY < 0) {
    upCount++
    if (upCount <= scrollTreshold) return

    upCount = 0
    const prevPageIndex = virtualPageIndex - 1

    // 只有在不是第一页时才触发
    if (prevPageIndex >= 0) {
      isResettingScroll = true
      // 前端分页不显示loading
      if (isApiUpdate.value) {
        state.loading = true
      }
      setTimeout(() => {
        virtualPageIndex = prevPageIndex
        setShowData(false) // 不重置滚动位置，保持在底部
        setTimeout(() => {
          isResettingScroll = false
          if (isApiUpdate.value) {
            state.loading = false
          }
        }, 10)
      }, 50)
    }
  }
}

// 添加防抖函数
const debouncedVirtualScroll = _.debounce(virtualScroll, 50)
const debouncedVirtualScroll2 = _.debounce(virtualScroll2, 50)

// 记录滚动方向
let isScrollingDown = false

// 修改事件绑定
const setShowData = (resetScroll = false, resetQuery = false) => {
  const myTableWindow = document.querySelector(
    `.${preName} .ant-table-container .ant-table-body`
  )

  // 在重置滚动位置前移除事件监听
  if (myTableWindow) {
    myTableWindow.removeEventListener('scroll', virtualScroll)
    myTableWindow.addEventListener('scroll', virtualScroll)
    myTableWindow.removeEventListener('wheel', virtualScroll2)
    myTableWindow.addEventListener('wheel', virtualScroll2)
  }

  if (resetQuery) {
    virtualPageIndex = 0
  }

  // 更新数据
  const start = virtualPageIndex * VIRTUAL_PAGE_SIZE
  const end = Math.min(start + VIRTUAL_PAGE_SIZE, allData.length)

  // 处理最后一页数据补齐
  if (end === allData.length && end - start < VIRTUAL_PAGE_SIZE) {
    // 计算需要补齐的数量
    const needFillCount = VIRTUAL_PAGE_SIZE - (end - start)
    // 从前面取数据补齐
    const fillData = allData.slice(Math.max(0, start - needFillCount), start)
    showData.value = [...fillData, ...allData.slice(start, end)]
  } else {
    showData.value = allData.slice(start, end)
  }

  // 控制滚动位置
  if (myTableWindow) {
    if (resetScroll) {
      // 重置查询时滚动到顶部
      myTableWindow.scrollTop = 0
      lastScrollTop = 0
    } else {
      const scrollHeight = myTableWindow.scrollHeight
      const clientHeight = myTableWindow.clientHeight

      if (end === allData.length) {
        // 最后一页时，如果有补齐数据，滚动到新数据的第一条
        const rowHeight = 44 // 表格行高
        myTableWindow.scrollTop =
          (VIRTUAL_PAGE_SIZE - (end - start)) * rowHeight
      } else if (isScrollingDown) {
        // 向下滚动时，滚动到顶部
        myTableWindow.scrollTop = 0
        lastScrollTop = 0
      } else {
        // 向上滚动时，保持在底部
        myTableWindow.scrollTop = scrollHeight - clientHeight
      }
    }
  }

  // 异步重新绑定事件监听
  setTimeout(() => {
    const myTableWindow = document.querySelector(
      `.${preName} .ant-table-container .ant-table-body`
    )
    if (myTableWindow) {
      myTableWindow.removeEventListener('scroll', virtualScroll)
      myTableWindow.addEventListener('scroll', virtualScroll)
      myTableWindow.removeEventListener('wheel', virtualScroll2)
      myTableWindow.addEventListener('wheel', virtualScroll2)
    }
  }, 0)
}

watch(
  () => props.loading,
  () => {
    try {
      setShowData(true, true)
    } catch (e) {
      console.log(e)
    }
  },
  { immediate: true }
)

// 设置选中数据
const selectedRecords = ref([])
const setSelectDatas = (keys) => {
  // 先删除，再添加
  // 直接加一步
  // rowSelection.selectedRowKeys = keys
  const deleteKeys = []
  props.dataSet.forEach((item) => {
    deleteKeys.push(item.key)
  })
  selectedRecords.value = selectedRecords.value.filter(
    (item) => !deleteKeys.includes(item.key)
  )
  keys.forEach((key) => {
    const record = props.dataSet.find((item) => item.key == key)
    if (record) selectedRecords.value.push(record)
  })
  const deleteKeysReal = []
  props.dataSet.forEach((item) => {
    if (!rowSelection.selectedRowKeys.includes(item.key))
      deleteKeysReal.push(item.key)
  })
  const keys2 = _.cloneDeep(rowSelection.selectedRowKeys)
  rowSelection.selectedRowKeys = []
  rowSelection.selectedRowKeys = keys2.filter(
    (key) => !deleteKeysReal.includes(key)
  )
}
// 清空选中
const clearSelect = () => {
  rowSelection.selectedRowKeys = []
  selectedRecords.value = []
  emit('onSelect', rowSelection.selectedRowKeys, selectedRecords.value)
}
// 设置选中，用于外部调用
const setSelectKeys = (keys) => {
  rowSelection.selectedRowKeys = keys
  setSelectDatas(keys)
  emit('onSelect', rowSelection.selectedRowKeys, selectedRecords.value)
}

// 修改pageChange函数
const pageChange = (page, pageSize) => {
  pageObj.current = page
  pageObj.pageSize = pageSize
  virtualPageIndex = 0 // 重置虚拟分页索引
  isApiUpdate.value = true // 标记为API更新
  state.loading = true // 显示loading状态
  setShowData(true, true) // 强制重置滚动位置
  emit('pageChange', pageObj)
  // 延迟重置loading状态，确保loading效果可见
  setTimeout(() => {
    if (!props.loading) {
      state.loading = false
    }
  }, 300)
}

const tableChange = (page, filters, sorter, other) => {
  emit('tableChange', page, filters, sorter, other)
}

// 将列宽保存在本地，使用节流和 requestAnimationFrame 优化
let resizeAnimationFrame = null
let lastWidth = 0
let flag = 1 // 添加 flag 变量定义

// 添加拖拽状态管理
const isResizing = ref(false)

// 修改 handleResizeColumn 函数
const handleResizeColumn = async (w, col, e) => {
  // 取消之前未执行的动画帧
  if (resizeAnimationFrame) {
    cancelAnimationFrame(resizeAnimationFrame)
  }

  // 处理拖拽状态
  const isDragging = e?.type === 'mousedown'
  if (isDragging !== isResizing.value) {
    isResizing.value = isDragging
    if (isDragging) {
      disableTableFeatures()
    } else {
      enableTableFeatures()
    }
  }

  // 使用 requestAnimationFrame 优化视觉更新
  resizeAnimationFrame = requestAnimationFrame(() => {
    // 如果列宽大于600，则列宽为600
    col.width = w > 600 ? 600 : w

    // 使用节流控制存储操作
    const myFlag = flag
    flag++

    clearTimeout(col._saveTimer)
    col._saveTimer = setTimeout(() => {
      if (myFlag + 1 !== flag) return
      // 使用异步操作避免阻塞主线程
      Promise.resolve().then(() => {
        localStorage.setItem(key, JSON.stringify(state.column))
      })
    }, 500)
  })
}

// 简化 disableTableFeatures 和 enableTableFeatures 函数
const disableTableFeatures = () => {
  document.querySelector(`.${preName}`)?.classList.add('table-resizing')
}

const enableTableFeatures = () => {
  document.querySelector(`.${preName}`)?.classList.remove('table-resizing')
}

const setKeys = () => {
  if (tableData?.value[0]?.children || props.dataIsTree) {
    setTreeKeys()
    return
  }
  // setTimeout(() => {
  if (!props.uniqueKeyName) {
    tableData?.value.map((item, index) => {
      item.key = `${item.id}_${index}_${pageObj.pageSize}_${pageObj.current}`
      item.seq_ = index
    })
  } else {
    tableData?.value.map((item, index) => {
      item.key = item[props.uniqueKeyName]
      item.seq_ = index
    })
  }
  // })
}
// 树形结构设置key
// 维护一个path，第一层，path长度为1，如：brand的话，path长度就为1
const path = []
// 将树的遍历和树的操作进行解耦，其中，树的操作operation函数传入树的节点，进行操作之后，输出这个节点的子节点
const tranverse = (tree, operation) => {
  if (tree) {
    tree.forEach((item) => {
      const children = operation(item)
      // if (item.status == '0') tree.splice(key, 1)
      path.push(item)
      if (children) tranverse(children, operation)
      path.pop()
    })
  }
}
// 设置key
const setKey = (item) => {
  if (!props.uniqueKeyName) {
    item.key = `${item.id}`
  } else {
    item.key = item[props.uniqueKeyName]
  }
  return item.children
}

const setKeyTree = (tree) => {
  tranverse(tree, setKey)
}
const setTreeKeys = () => {
  setTimeout(() => {
    setKeyTree(tableData?.value)
  })
}
const getColumnUniqueAttr = () => {
  // 从column中提取唯一性质
  let attr = ''
  props.column.forEach((item) => {
    attr += item.dataIndex
  })
  return attr
}

const setColumnUniqueKey = async () => {
  key =
    'column' +
    router.currentRoute.value.fullPath +
    ' ' +
    (await cryptoJs.MD5(getColumnUniqueAttr()))
}

onMounted(async () => {
  await setColumnUniqueKey()

  await reload()

  // 初始化时绑定滚动事件
  const myTableWindow = document.querySelector(
    `.${preName} .ant-table-container .ant-table-body`
  )
  if (myTableWindow) {
    myTableWindow.addEventListener('scroll', virtualScroll)
  }

  if (props.tableHeight == 'fix-bottom') caculateHeight()
  windowResizeObserver.observe(document.body)
})

// 操作栏自适应宽度
const optColumnWidthAuto = ref(0)
const reload = async () => {
  await setColumnUniqueKey()
  state.column = props.column.filter((item) => item.fieldStatue === 'show')
  if (props.operations.length > 0) {
    state.column.push({
      title: '操作',
      dataIndex: 'operations',
      fieldStatue: 'show',
      type: 'operations',
      resizable: false,
      width: optColumnWidthAuto.value,
      fixed: 'right',
      ellipsis: true,
    })
  }
  loadColumnGeo()
  virtualPageIndex = 0 // 重置虚拟分页索引
  isApiUpdate.value = true // 标记为API更新
  state.loading = true // 显示loading状态
  setShowData(true) // 强制重置滚动位置
  // 延迟重置loading状态，确保loading效果可见
  setTimeout(() => {
    if (!props.loading) {
      state.loading = false
    }
  }, 300)
}

const lastColumnWidth = ref(120)
const loadColumnGeo = async () => {
  let column = localStorage.getItem(key)
  if (!column) {
    state.column.map((item, index) => {
      // item.width = item.width || 120 // 使用默认宽度
      if (index < state.column.length - 1) item.width = item.width || 120
      else {
        item.width = undefined
        lastColumnWidth.value = item.width || 120
      }
    })
    return
  }
  // 保留从本地存储加载列宽配置
  column = JSON.parse(column)
  for (let i = 0; i < state.column.length; i++) {
    for (let j = 0; j < column.length; j++) {
      if (state.column[i].dataIndex == column[j].dataIndex) {
        state.column[i].width = column[j].width
        state.column[i].fixed = column[j].fixed
        state.column[i].hidden = column[j].hidden
        state.column[i].columnSortKey = j
        break
      }
      state.column[i].columnSortKey = i
    }
  }
  state.column.sort((a, b) => a.columnSortKey - b.columnSortKey)
  const optColumn = state.column.find((item) => item.dataIndex == 'operations')
  if (optColumn) optColumn.width = optColumnWidthAuto.value
}

// 需要一个列副本
const columnCopy = computed(() => {
  state.column.forEach((item) => {
    if (item.type == 'operations') return
    item.resizable = true
    item.ellipsis = true
  })
  return state.column.filter((item) => !item.hidden)
})

const openFieldsConfig = () => {
  fieldsConfigOpen.value = true
}

const fieldsConfigSave = (val) => {
  fieldsConfigOpen.value = false
  state.column = val
  localStorage.setItem(key, JSON.stringify(state.column))
  // window.location.reload()
  // 每次保存之后要重新加载
  tableKey.value += 1
  reload()
  emit('updateColumnProp')
}

const reloadTable = () => {
  tableKey.value += 1
  reload()
}

const preName = `table-${Math.floor(Math.random() * 1000000)}`
const randomName = `${preName} main-view-table`
// 表格自适应最大高度
const tableBodyStyle = ref('<style></style>')
watch(
  () => [props.tableMaxHeight, props.tableMinHeight],
  () => {
    setTimeout(() => {
      if (props.tableMaxHeight !== '' && props.tableMinHeight === '') {
        tableBodyStyle.value = `<style>.${preName} .ant-table-body { max-height: ${props.tableMaxHeight} !important; }</style>`
      }
      if (props.tableMaxHeight === '' && props.tableMinHeight !== '') {
        tableBodyStyle.value = `<style>.${preName} .ant-table-body { min-height: ${props.tableMinHeight} !important; }</style>`
      }
      if (props.tableMaxHeight !== '' && props.tableMinHeight !== '') {
        tableBodyStyle.value = `<style>.${preName} .ant-table-body { max-height: ${props.tableMaxHeight} !important; min-height: ${props.tableMinHeight} !important; }</style>`
      }
    })
  },
  { immediate: true }
)
// 列选中功能
const tableCellClass = ref('table-cell-normal')
const dragSelectKeys = ref([]) // 当前选中的行的keys
const multiSelectKeys = ref([[]]) // 多选结果
let dragSelectProp = '' // 选中的列
let dragStartKey = ''
let dragEndKey = ''
let mouseDownFlag = false
const decideClass = (record, prop) => {
  if (
    multiSelectKeys.value.flat().includes(record.key) &&
    prop == dragSelectProp &&
    prop != 'operations'
  )
    return 'table-cell-selected'
  else return 'table-cell-normal'
}
const onDownField = (record, prop, text, event) => {
  // 如果按下的是shift键，则需要进行selectKeys（从上次的继续选，同时也不会清空）
  if (event.shiftKey) {
    mouseDownFlag = true
    dragSelectProp = prop
    dragStartKey = multiSelectKeys.value[multiSelectKeys.value.length - 1][0]
    dragEndKey = record.key
    selectKeys(false)
    return
  }
  mouseDownFlag = true
  dragSelectProp = prop
  dragStartKey = record.key
  dragSelectKeys.value = []
  // 新加逻辑，当按住control再down的时候，不会清空上次的选中
  if (!event.ctrlKey) {
    multiSelectKeys.value = [[]]
  }
}

const selectKeys = (isOver) => {
  // 需要和dragSelectKeys对比并修剪
  dragSelectKeys.value = []
  const startIndex = tableData.value.findIndex(
    (item) => item.key == dragStartKey
  )
  const endIndex = tableData.value.findIndex((item) => item.key == dragEndKey)
  const [upIndex, downIndex] = [startIndex, endIndex].sort((a, b) => a - b)
  for (let i = 0; i < tableData.value.length; i++) {
    if (upIndex <= i && i <= downIndex) {
      dragSelectKeys.value.push(tableData.value[i].key)
    }
  }
  // over时，需要删除上次的选中
  if (isOver) multiSelectKeys.value.pop()
  multiSelectKeys.value.push(_.cloneDeep(dragSelectKeys.value))
}

const copyTable = () => {
  // 改为真实text处理
  // setTimeout(() => {
  //   const selectItems = document.querySelectorAll(`.${preName} .table-cell-selected`)
  //   const selectTexts = Array.from(selectItems).map((item) => item.textContent)
  //   if (selectTexts.length > 0) navigator.clipboard.writeText(selectTexts.join(';'))
  //   setTimeout(() => {
  //     showCopyBtn.value = false
  //     showCopyBtn2.value = false
  //   }, 200)
  //   if (window.myTableCopyFlag) return
  //   window.myTableCopyFlag = true
  //   message.success('复制成功')
  //   window.setTimeout(() => {
  //     window.myTableCopyFlag = false
  //   })
  // })

  // 由于使用虚拟滚动，无法再通过真实dom处理
  // 从multiSelectKeys中获取选中的key
  const currentCol = state.column.find(
    (item) => item.dataIndex == dragSelectProp
  )
  const texts = []
  const flatCopyKeys = multiSelectKeys.value.flat()
  tableData.value.forEach((item) => {
    if (flatCopyKeys.includes(item.key)) {
      texts.push(translate(item[dragSelectProp], currentCol, item))
    }
  })
  if (texts.length > 0) navigator.clipboard.writeText(texts.join(';'))
  if (window.myTableCopyFlag) return
  window.myTableCopyFlag = true
  message.success('复制成功')
  window.setTimeout(() => {
    window.myTableCopyFlag = false
  })
}
const translate = (value, currentCol, record) => {
  if (currentCol.type == 'input') {
    return decideShowStr(value)
  }
  if (currentCol.type == 'select') {
    return currentCol.options?.find((item) => item.value == value)?.label ?? '-'
  }
  if (['date', 'rangeDate', 'singleDate'].includes(currentCol.type)) {
    return currentCol.valuetype == 'timestamp'
      ? value != null
        ? dayjs(Number(value)).format(currentCol.format)
        : '-'
      : value
  }
  if (currentCol.isCustome && currentCol.copyFun) {
    return currentCol.copyFun(record)
  } else if (currentCol.isCustome) {
    return '-'
  }
  return value ?? '-'
}
const copy = (event) => {
  if (event.ctrlKey && event.key === 'c') {
    event.preventDefault()

    copyTable()
    return
  }
  copyTable()
}

const addCopy = () => {
  document.addEventListener('copy', copy)
}

const removeCopy = () => {
  document.removeEventListener('copy', copy)
}

const onUpField = (record, prop, text, event) => {
  mouseDownFlag = false
  dragEndKey = record.key
  // 这里要在鼠标位置出现一个复制按钮
  showCopyBtn.value = true
  showCopyBtn2.value = false
  copyBtnStyle.value = {
    left: `${event.clientX}px`,
    top: `${event.clientY}px`,
  }
  selectKeys()
}

const onOverField = (record, prop, text, event) => {
  dragEndKey = record.key
  if (mouseDownFlag) {
    selectKeys(true)
  }
}

// 计算文字长度
const calcTextLength = (text) => {
  let canvas = document.createElement('canvas')
  let context = canvas.getContext('2d')
  context.font = '14px 黑体 normal'
  return context.measureText(text).width
}
// 右键表头，复制全列
const currentColIndex = ref(0)
const currentColProp = ref('')
const customHeaderRow = (columns, index) => {
  const copyButton = (e) => {
    e.preventDefault()
    if (!e.target.textContent) {
      return
    }
    showCopyBtn2.value = false
    showCopyBtn.value = false
    const currentTitle = e.target.textContent
    currentColIndex.value = columns.findIndex(
      (item) => item.title == currentTitle
    )
    currentColProp.value = columns[currentColIndex.value].dataIndex
    const colWidth = e.target.offsetWidth
    // 当前元素的坐标
    // 计算文字的长度，还要考虑列宽
    const textWidth = calcTextLength(currentTitle)
    const width = Math.min(textWidth + 21, colWidth - 15)
    setTimeout(() => {
      copyBtnStyle2.value = {
        left: `${e.target.getBoundingClientRect().left + width}px`,
        top: `${e.target.getBoundingClientRect().top + 15}px`,
        color: '#081225',
        opacity: 0.45,
        zIndex: 9999,
      }
      showCopyBtn2.value = true
      showCopyBtn.value = false
    })
  }
  return {
    onMouseover: copyButton,
    // onMousemove: copyButton,
    onMouseleave: (e) => {
      showCopyBtn2.value = false
    },
  }
}
window.addEventListener('wheel', () => {
  showCopyBtn2.value = false
})

const copyCol = () => {
  const copyItems = document.querySelectorAll(
    `.${preName} td.ant-table-cell:nth-child(${currentColIndex.value + 1})`
  )
  const selectTexts = Array.from(copyItems).map((item) => item.textContent)
  if (selectTexts.length > 0)
    navigator.clipboard.writeText(selectTexts.join(';'))
  setTimeout(() => {
    showCopyBtn2.value = false
    showCopyBtn.value = false
  }, 200)

  // 由于虚拟滚动，改为从数据中复制
  const currentCol = state.column.find(
    (item) => item.dataIndex == currentColProp.value
  )
  const texts = []
  tableData.value.forEach((item) => {
    texts.push(translate(item[currentColProp.value], currentCol, item))
  })
  if (texts.length > 0) navigator.clipboard.writeText(texts.join(';'))
  message.success('复制成功')
}

const onMoveField = (event) => {
  // 最后一个功能，over到最后一行数据时，触发滚动
  if (!mouseDownFlag) return
  const mouseY = event.clientY
  const myTableWindow = document.querySelector(
    `.${preName} .ant-table-container .ant-table-body`
  )
  if (!myTableWindow) return
  const bottom = myTableWindow.getBoundingClientRect().bottom
  const top = myTableWindow.getBoundingClientRect().top
  // 如果table很矮，则需要按就近原则
  const bottomLine = Math.max((bottom + top) / 2, bottom - 50)
  const topLine = Math.min((bottom + top) / 2, top + 50)
  if (mouseY > bottomLine) {
    myTableWindow.scrollBy(0, 20)
    virtualScroll({ deltaY: 15 })
  }
  if (mouseY < topLine) {
    myTableWindow.scrollBy(0, -20)
    virtualScroll({ deltaY: -15 })
  }
}

// 自适应高度
const tableHeight2 = ref(props.tableHeight)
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
  const tableContainer = document.querySelector(
    `.${preName} .ant-table-container`
  )
  const body = document.querySelector(`body`)
  const realHeight = tableContainer.getBoundingClientRect().height
  tableHeight2.value = Math.floor(
    realHeight + (window.innerHeight - ItemBottom) - props.fixBottomValue - 5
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
        }, 500)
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
const debounceCalculateHeight = _.debounce(caculateHeight, 50)
// 窗口变化时吸底
const windowResizeObserver = new ResizeObserver(() => {
  if (props.tableHeight == 'fix-bottom') caculateHeight()
})

// popover处理：1. 点击三个点要显示，2. 点击其他地方要隐藏，3. 点击三个点要隐藏其他的popover，并且要阻止传播
const switchOptsPopover = (record, dataSet, e) => {
  e.stopPropagation()
  record._optsPopoverVisible = !record._optsPopoverVisible
  dataSet.forEach((item) => {
    if (record.key != item.key) {
      item._optsPopoverVisible = false
    }
  })
}
window.addEventListener('click', () => {
  tableData.value.forEach((item) => {
    item._optsPopoverVisible = false
  })
})

// tooltip处理
const toolTipTarget = ref(null)
const toolTipText = ref('')
const toolTipOpen = ref(false)
const showTooltip = (e, record, column) => {
  // 如果正在拖拽，不显示tooltip
  if (isResizing.value) return

  if (e.target.offsetWidth < e.target.scrollWidth) {
    // 更新tooltip状态
    toolTipTarget.value = e.target
    toolTipText.value = e.target.textContent
    toolTipOpen.value = true
    record['_tooltipOpen' + column.dataIndex] = true
  } else {
    toolTipTarget.value = null
    toolTipText.value = ''
    toolTipOpen.value = false
    record['_tooltipOpen' + column.dataIndex] = false
  }
}
const closeTooltip = (e, record, column) => {
  toolTipTarget.value = null
  toolTipText.value = ''
  toolTipOpen.value = false
  record['_tooltipOpen' + column.dataIndex] = false
}

// 表格滚动，该功能废弃不用
const scrollClass = ref('table-no-scroll')
let scrollTimer = null
const scrollTable = (e) => {
  // console.log('scroll', e)
  setTimeout(() => {
    scrollClass.value = 'table-can-scroll'
    clearTimeout(scrollTimer)
    scrollTimer = setTimeout(() => {
      scrollClass.value = 'table-no-scroll'
    }, 2000)
  })
}

const decideShowStr = (data, defaultValue) => {
  if (data === 0) return data
  return data ?? defaultValue ?? '-'
}
onUnmounted(() => {
  // 清理表格相关事件监听
  const myTableWindow = document.querySelector(
    `.${preName} .ant-table-container .ant-table-body`
  )
  if (myTableWindow) {
    myTableWindow.removeEventListener('scroll', virtualScroll)
    myTableWindow.removeEventListener('wheel', virtualScroll2)
  }

  // 清理全局事件监听
  document.removeEventListener('copy', copy)
  window.removeEventListener('wheel', () => {
    showCopyBtn2.value = false
  })

  // 清理所有 Observer
  if (observer) observer.disconnect()
  if (observer2) observer2.disconnect()
  windowResizeObserver.disconnect()

  // 清理动画帧
  if (resizeAnimationFrame) {
    cancelAnimationFrame(resizeAnimationFrame)
  }

  // 清理所有列的定时器
  state.column.forEach((col) => {
    if (col._saveTimer) {
      clearTimeout(col._saveTimer)
    }
  })

  // 清理防抖函数
  debouncedVirtualScroll.cancel()
  debouncedVirtualScroll2.cancel()

  // 重置状态
  toolTipTarget.value = null
  toolTipText.value = ''
  toolTipOpen.value = false
  showCopyBtn.value = false
  showCopyBtn2.value = false

  // 清理滚动定时器
  if (scrollTimer) {
    clearTimeout(scrollTimer)
  }

  // 清理计算高度的定时器
  if (calcWidthTimer.value) {
    clearTimeout(calcWidthTimer.value)
  }
})
onDeactivated(() => {
  document.removeEventListener('copy', copy)
})

// 合并loading状态
const mergedLoading = computed(() => {
  // 在前端分页滚动时不显示loading
  // if (!isApiUpdate.value) {
  //   return false
  // }
  // 在API请求、切换页码和改变size时显示loading
  return props.loading || state.loading
})

defineExpose({
  tableData,
  addQueryForm,
  queryForm,
  state,
  pageObj,
  selectKeys: rowSelection,
  selectedRecords,
  clearSelect,
  setSelectKeys,
  reloadTable,
})
</script>

<style scoped lang="less">
.table-cell-selected {
  background-color: #f0f3f4;
  // height: 100%;
  // text-indent: 10px;
}
.table-row {
  height: 30px;
  // background-color: aqua;
}
:deep(.ant-table) {
  border-radius: 2px;
  border: 1px solid #f0f0f0;
}
.ant-card {
  border-color: white !important;
}
:deep(th.ant-table-cell) {
  &.ant-table-cell-fix-right-first {
    padding-left: 16px !important;
    text-indent: 0px !important;
  }
}
:deep(.ant-table-cell) {
  padding: 0 !important;
  text-indent: 16px !important;
  height: 44px;
  // font-family: MiSans-Medium;
  &:not(th) {
    border-bottom: 0px !important;
  }
  .ant-table-cell-content {
    height: 100%;
    display: flex !important;
    align-items: center;
    // font-family: MiSans-Medium;
    // font-weight: bold;
  }
  .ant-tag {
    text-indent: 0;
  }
  .ant-empty-description {
    text-indent: 0;
  }
  // 表格单元格文字
  .table-cell-normal > div,
  .table-cell-selected > div {
    width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    // display: block !important;
    // font-family: MiSans;
    font-size: 14px;
    font-weight: 330;
    line-height: 22px;
    // display: flex;
    // align-items: center;
    letter-spacing: 0em;
    font-variation-settings: 'opsz' auto;
    /* 文字色/次要信息 */
    color: rgba(8, 18, 37, 0.65);
    display: block;
    text-indent: 16px;
    // display: block;
    // 只包含文本的span
    // span:only-child:not(:empty):not(:nth-child(1)):not(:nth-last-child(1)) {
    // span:only-child:not(:empty) {
    // span:has(:only-child::text) {
    > span:not(.ant-tag) {
      width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      display: block;
      // font-family: MiSans;
      font-size: 14px;
      font-weight: 330;
      line-height: 22px;
      // display: flex;
      align-items: center;
      letter-spacing: 0em;
      font-variation-settings: 'opsz' auto;
      /* 文字色/次要信息 */
      color: rgba(8, 18, 37, 0.65);
    }
  }
}
:deep(.ant-table-row-selected) {
  &:hover {
    td {
      background-color: #f0f3f4 !important;
    }
  }
}
:deep(.ant-table-cell.ant-table-selection-column) {
  // display: block;
  align-items: center;
  justify-content: center;
  text-indent: 0 !important;
  width: 48px !important;
  .ant-checkbox-inner {
    border-radius: 2px;
  }
}
// :deep(.ant-table-container) {
//   height: var(--table-height) !important;
// }
.table-setup-icon:hover {
  cursor: pointer;
}
.dynamic-table-container {
  font-family: MiSans;
  font-size: 14px;
  font-weight: 330;
  background-color: white;
}
.table-select-title {
  // font-family: MiSans;
  font-size: 14px;
  // font-weight: 330;
  line-height: 22px;
  display: flex;
  align-items: center;
  text-transform: capitalize;
  letter-spacing: 0em;
  font-variation-settings: 'opsz' auto;
  /* 文字色/次要信息 */
  color: rgba(8, 18, 37, 0.65);
}
.table-select-clear {
  color: #1677ff;
}
.main-view-table {
  margin: 0 10px 0 10px;
}
.table-header-btn {
  border-radius: 2px;
  height: 32px;
  padding: 0 8px;
}
:deep(.ant-card-body) {
  padding: 0 0 5px 0;
}
:deep(.ant-table-container) {
  // height: 200px;
  // overflow-y: scroll;
}
.ant-card:not(:has(.main-table-pagination)) .dynamic-table-container {
  margin-bottom: 12px;
}
:deep(.ant-table-wrapper) {
  margin: 0px;
}
#myButton {
  position: absolute;
  // display: none;
  // padding: 10px;
  // background-color: #007bff;
  // color: blue;
  // border: none;
  border-radius: 0px;
  // transition: all 0.3s ease;
}
.main-table-tag {
  border-radius: 2px;
  padding: 1px 8px;
}

.main-table-tag.main-error {
  // background: #FFF0F6;
  // box-sizing: border-box;
  // /* 法式洋红（拓展色）/法式洋红3 */
  // border: 1px solid #FFADD2;
  // color: #EB2F96;
}
.table-header-btns {
  > * {
    margin-right: 8px;
  }
  > *:last-child {
    margin-right: 0px;
  }
}
.main-view-table-card .ant-table-body {
  scroll-behavior: smooth; /* 添加平滑滚动效果 */
}
</style>
<style lang="less">
.main-view-table th.ant-table-cell {
  border-start-end-radius: 0 !important;
  border-start-start-radius: 0 !important;
}
.main-view-table .ant-pagination.ant-pagination-mini {
  display: none !important;
}
.main-view-table {
  .ant-table-placeholder {
    > .ant-table-cell {
      border-bottom: 0px !important;
    }
  }
}
.main-table-pagination {
  display: flex;
  font-size: 14px;
  font-weight: 330;
  line-height: 22px;
  display: flex;
  align-items: center;
  letter-spacing: 0em;
  font-variation-settings: 'opsz' auto;
  /* 文字色/次要信息 */
  color: rgba(8, 18, 37, 0.65);
  margin-right: 8px !important;
  margin-bottom: 12px !important;
  // 分页器的页码
  .ant-pagination-item {
    border-radius: 2px;
    a {
      color: rgba(8, 18, 37, 0.65);
    }
  }
  .ant-pagination-item-active {
    border-radius: 2px;
    opacity: 1;
    box-sizing: border-box;
    border-color: rgba(8, 18, 37, 0.65);
    a {
      color: rgba(8, 18, 37, 0.88);
    }
  }
  .ant-pagination-item-active:hover {
    border-radius: 2px;
    opacity: 1;
    box-sizing: border-box;
    border-color: rgba(8, 18, 37, 0.65);
    a {
      color: rgba(8, 18, 37, 0.88);
    }
  }
  .ant-pagination-jump-prev-custom-icon {
    display: flex;
    align-items: center;
  }
  .ant-pagination-jump-next-custom-icon {
    display: flex;
    align-items: center;
  }
  .ant-pagination-item-ellipsis {
    width: fit-content;
  }
  .ant-pagination-item-link {
    opacity: 0.45;
  }
}
.main-table-pagination .ant-pagination-options {
  display: flex;
  text-align: center;
  align-items: center;
  .ant-pagination-options-quick-jumper {
    display: flex;
    align-items: center;
    text-align: center;
    input {
      border-radius: 2px;
    }
  }
  .ant-pagination-options-size-changer {
    width: fit-content !important;
    overflow: visible;
    .ant-select-selector {
      width: fit-content;
      overflow: visible;
      *:not(.ant-select-selection-search-input) {
        width: fit-content;
        overflow: visible;
      }
      // *.ant-select-selection-search-input {
      //   width: fit-content;
      //   overflow: hidden;
      // }
    }
    .ant-select-selection-item {
      color: rgba(8, 18, 37, 0.65);
      width: fit-content;
      overflow: visible;
    }
    .ant-select-dropdown {
      width: fit-content !important;
      overflow: visible;
      > div {
        width: 100%;
        .rc-virtual-list {
          width: 100%;
          .rc-virtual-list-holder {
            width: 100%;
            > div {
              width: 100%;
              .rc-virtual-list-holder-inner {
                width: 100%;
                * {
                  padding-left: 2px !important;
                  padding-right: 2px !important;
                }
              }
            }
          }
        }
      }
    }
  }
  .ant-select-selector {
    border-color: #e5e7eb !important;
  }
}
// popover的样式
.ant-popover:has(#main-table-opts-content) {
  padding: 0;
  border-radius: 2px;
  .ant-popover-arrow {
    display: none;
  }
  .ant-popover-inner {
    padding: 4px;
    border-radius: 2px;
    button {
      padding: 5px 12px;
      height: 32px;
    }
  }
}
// 表格边距
.dynamic-table-container:not(:has(.p-table-cell)):not(:has(.p-table-body)) {
  margin: 0 16px;
}
// 按钮间距
.table-operations-cell-content {
  margin-left: 16px;
  > button {
    padding-left: 0px !important;
    padding-right: 12px !important;
  }
  > :nth-last-child(1) {
    // padding-right: 0px !important;
  }
}
// 移入表格时出现滚动条，只能用颜色来隐藏了，其他方法都不行
.main-view-table-card
  .ant-table-body:not(:has(.p-table-cell)):not(.p-table-body) {
  overflow: scroll !important;
  &:not(:hover) {
    &::-webkit-scrollbar-thumb {
      background: transparent;
    }
  }
  .ant-table-tbody {
    tr {
      &:nth-last-child(1) {
        td {
          border-bottom: 1px solid #f0f0f0 !important;
        }
      }
    }
  }
}
.main-view-table-card .ant-table-content:not(:has(.p-table-cell)) {
  overflow-x: auto !important;
  &:not(:hover) {
    &::-webkit-scrollbar-thumb {
      background: transparent;
    }
  }
}
.main-view-table-card:not(:has(.p-table-body)) {
  *::-webkit-scrollbar {
    width: 6px;
    height: 6px;
    margin-right: 2px;
  }
  *::-webkit-scrollbar-track {
    // background: #fff;
    border-radius: 2px;
  }

  *::-webkit-scrollbar-thumb {
    // background: rgb(8, 18, 37, 0.15);
    border-radius: 10px;
  }

  *::-webkit-scrollbar-thumb:hover {
    // background: rgb(8, 18, 37, 0.25);
  }

  *::-webkit-scrollbar-corner {
    // background: #fff;
  }
}

// 拖拽时的样式优化
.table-resizing {
  // 禁用文本选择
  user-select: none;

  // 优化拖拽时的视觉效果
  .ant-table-cell {
    transition: none !important;
    transform: translateZ(0); // 开启硬件加速
    backface-visibility: hidden;
    will-change: transform;
  }

  // 拖拽时固定表格布局
  .ant-table-container {
    table-layout: fixed !important;
  }

  // 拖拽时的把手样式
  :deep(.ant-table-column-resizer) {
    background: #1677ff;
    width: 2px;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: -1px;
      width: 4px;
      height: 100%;
      background: rgba(22, 119, 255, 0.15);
    }
  }
}

// 优化拖拽把手的样式
:deep(.ant-table-column-resizer) {
  width: 1px;
  height: 100%;
  cursor: col-resize;
  position: absolute;
  right: 0;
  top: 0;
  z-index: 1;
  background: #e8e8e8;
  transition: background 0.2s;

  // 扩大响应区域并添加视觉反馈
  &::after {
    content: '';
    position: absolute;
    top: 0;
    right: -4px;
    bottom: 0;
    left: -4px;
    background: transparent;
  }

  // 鼠标悬停效果
  &:hover,
  &:active {
    background: #1677ff;
    width: 2px;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: -1px;
      width: 4px;
      height: 100%;
      background: rgba(22, 119, 255, 0.15);
    }
  }
}
.mytable-tooltip-hint {
  max-width: 600px;
  // max-height: 100px;
  display: -webkit-box; /* 将对象作为弹性伸缩盒子模型显示 */
  -webkit-line-clamp: 8; /* 显示的行数 */
  -webkit-box-orient: vertical; /* 设置或检索伸缩盒对象的子元素的排列方式 */
  overflow: hidden; /* 溢出隐藏 */
  .ant-tooltip-content {
    // overflow: hidden;
    color: transparent;
    background-color: transparent;
    .ant-tooltip-inner {
      box-shadow: none;
    }
  }
}

// 列头按钮边距修改
.ant-table-column-sorter.ant-table-column-sorter-full {
  text-indent: 0px !important;
  padding-right: 16px;
}
</style>
