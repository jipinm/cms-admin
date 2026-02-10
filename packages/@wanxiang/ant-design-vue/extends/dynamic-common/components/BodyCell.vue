<template>
  <template v-if="column.type == 'boolean'">
    <chery-switch v-model="record[column.dataIndex]" :disabled="true" style="user-select: none" />
  </template>
  <template v-else-if="column.type == 'input'">
    <span v-if="record[column.dataIndex]?.trim?.() == ''" :class="column.dataIndex">{{ '-' }}</span>
    <!-- <a-tooltip
      v-else
      v-model:open="record['_tooltipOpen' + column.dataIndex]"
      trigger="contextmenu"
    > -->
      <!-- <template #title>{{ record[column.dataIndex] }}</template> -->
      <!-- {{ record['_tooltipOpen' + column.dataIndex] }} -->
      <span :class="column.dataIndex">
        <!-- @mouseenter="(e) => showTooltip(e, record, column)"
          @mouseleave="(e) => closeTooltip(e, record, column)" -->
        {{ decideShowStr(record[column.dataIndex]) }}
      </span>
    <!-- </a-tooltip> -->
  </template>
  <template v-else-if="['date', 'rangeDate', 'singleDate'].includes(column.type)">
    <!-- <a-tooltip v-model:open="record['_tooltipOpen' + column.dataIndex]" trigger="contextmenu">
      <template #title>{{ translate(record[column.dataIndex], column, record) }}</template> -->
      <span :class="column.dataIndex">
        <!-- @mouseenter="(e) => showTooltip(e, record, column)"
      @mouseleave="(e) => closeTooltip(e, record, column)" -->
        {{
          column.valuetype == 'timestamp'
            ? record[column.dataIndex] != null
              ? dayjs(Number(record[column.dataIndex])).format(column.format)
              : '-'
            : record[column.dataIndex]
        }}
      </span>
    <!-- </a-tooltip> -->
  </template>
  <template v-else-if="column.type === 'select'">
    <a-tag
      v-if="
        (column.translate == undefined || column.translate == true) &&
        column.options?.find((item) => item.value == record[column.dataIndex])
      "
      :color="record[column.dataIndex] == (column.errorValue ?? 0) ? 'red' : 'green'"
      :class="`main-table-tag ${column.tagClass ? column.tagClass[record[column.dataIndex]] : ''} ${record[column.dataIndex] == (column.errorValue ?? 0) ? 'main-error' : 'main-normal'}`"
      >{{ column.options?.find((item) => item.value == record[column.dataIndex])?.label }}</a-tag
    >
    <span v-else>{{ record[column.dataIndex] ?? '-' }}</span>
  </template>
  <template v-else-if="column.type === 'operations'">
    <div class="main-table-operations" ref="optCellRef">
      <div v-for="(opt, index) in operations" :key="index" :index="index" class="total-opt">
        <template v-if="(!opt.disabled || opt.disabled !== true) && !optIsFolded(index, opt, record)">
          <!-- 预设按钮，link样式，点击之后直接发送信号 -->
          <a-button
            :key="opt.key"
            type="link"
            size="small"
            v-if="!opt.isCustome"
            v-permission="opt.permission"
            @click="emit(opt.emitName, record)"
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
      </div>
      <template v-if="optHasFolded">
        <a-popover
          trigger="hover"
          placement="bottomRight"
          :class="'my-opts-popover'"
          
        >
          <template #content>
            <div
              v-for="(opt, index) in operations"
              @click="showPop = false"
              v-show="showPop"
              :key="opt.key"
            >
              <template v-if="optIsFolded(index, opt, record)">
                <a-row :key="opt.key" id="main-table-opts-content" :style="{ '--table-font-size': `${token.tableFontSize ?? 14}px`, '--primary-color': token.colorPrimary, '--primary-color-hover': token.colorPrimaryHover }" class="main-table-operations">
                  <!-- 预设按钮，link样式，点击之后直接发送信号 -->
                  <a-button
                    :key="opt.key"
                    type="link"
                    size="small"
                    v-if="!opt.isCustome"
                    v-permission="opt.permission"
                    @click="emit(opt.emitName, record)"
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
            @mouseover="handleOverPop(record)"
            class="my-opts-popover-icon"
          />
        </a-popover>
      </template>
    </div>
  </template>
  <!-- 自定义字段显示 -->
  <template v-else-if="column.component">
    <!-- <a-tooltip v-model:open="record['_tooltipOpen' + column.dataIndex]" trigger="contextmenu">
      <template #title>{{ translate(record[column.dataIndex], column, record) }}</template> -->
      <component
        :is="column.component"
        :ref="(el) => column.hasRef === true ? column.ref[record.key] = el : ''"
        v-model:value="record[column.dataIndex]"
        v-bind="column.attrs ? column.attrs(record) : {}"
        v-on="column.ons ? column.ons(record, emit) : {}"
        v-permission="column.permission"
        :class="column.dataIndex"
        >{{ column.text ? column.text(record) : '-' }}</component
      >
    <!-- </a-tooltip> -->
  </template>
</template>
<script setup>
  import { computed, inject, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
  import dayjs from 'dayjs'
  import CherySwitch from '../../../libs/switch.vue'
  import tableRowOptMoreIcon from '../../icons/tableRowOptMoreIcon.vue'

  const props = defineProps({
    column: {
      type: Object,
      default: () => {}
    },
    record: {
      type: Object,
      default: () => {}
    },

    text: {
      type: String,
      default: ''
    },
    operations: {
      type: Array,
      default: () => []
    },
    tableData: {
      type: Array,
      default: () => []
    },
    optCount: {
      type: Number,
      default: 3
    },
    maxCellWidth: {
      type: Number,
      default: 0
    },
    optCanFold: {
      type: Boolean,
      default: true
    },
    rowKeyName: {
      type: String,
      default: 'id'
    }
  })
  import { theme } from 'ant-design-vue'
  const { useToken } = theme
  const { token } = useToken()

  const emit = inject('emits')

  const myEmit = defineEmits(['init'])

  /** 操作按钮折叠计算相关 **/
  const optCellRef = ref(null)
  // 维护一个index，指示操作按钮的折叠位置，在这个index之后的按钮会被折叠
  const foldPos = ref(props.operations.length)
  const optIsFolded = (index) => {
    if (props.optCanFold === false) return false
    if (index >= foldPos.value) return true
    return false
  }
  const calcFrontWidth = (index, widths) => {
    return widths.reduce((pre, cur, i) => {
      if (index > i) return pre + cur
      return pre
    }, 0)
  }
  const calcAfterWidth = (index, widths) => {
    return widths.reduce((pre, cur, i) => {
      if (index > i) return pre
      return pre + cur
    }, 0)
  }
  const btnWidths = ref([])
  // 有折叠按钮的判断：1. optCanFold为false时，false，2. foldPos位置的后面的总宽度大于0，为true
  const optHasFolded = computed(() => {
    if (props.optCanFold === false) return false
    if (calcAfterWidth(foldPos.value, btnWidths.value) > 0) return true
    return false
  })
  const calcOptWidth = () => {
    if (!optCellRef.value) return
    // const btnsArray = Array.from(optCellRef.value.querySelectorAll('.total-opt'))
    const btnsArray = Array.from(optCellRef.value.children).filter(item => item.classList.contains('total-opt'))
    btnWidths.value = btnsArray.map((item) => item.getBoundingClientRect().width)
    let count = 0
    let optWidth = 0
    for (let i = 0; i < btnWidths.value.length; i++) {
      const width = btnWidths.value[i]
      if (width > 0) count++
      if (count === props.optCount || i === btnWidths.value.length - 1) {
        foldPos.value = i + 1
        optWidth = calcFrontWidth(i + 1, btnWidths.value)
        break
      }
    }
    // if (optHasFolded.value) optWidth += 16
    myEmit('init', optWidth, optHasFolded.value)
    // debugger
  }
  /** 操作按钮折叠计算相关（end） **/

  /** popover显隐相关 **/
  // 悬浮情况下，没有多重显示问题，以下代码无用
  const switchOptsPopover = (record, dataSet, e) => {
    e.stopPropagation()
    record._optsPopoverVisible = !record._optsPopoverVisible
    dataSet.forEach((item) => {
      if (record[props.rowKeyName] != item[props.rowKeyName]) {
        item._optsPopoverVisible = false
      }
    })
    setTimeout(() => {
      // 这里把所有其他popover元素删除，防止页面出现多个popover
      const popovers = document.querySelectorAll('.ant-popover:has(#main-table-opts-content):not(.ant-popover-placement-bottomRight)')
      popovers.forEach((item) => {
        item.parentNode.parentNode.remove()
      })
    }, 100)
  }
  const clearOtherPops = () => {
      // 这里把所有其他popover元素删除，防止页面出现多个popover
      const popovers = document.querySelectorAll('.ant-popover:has(#main-table-opts-content):not(.ant-popover-placement-bottomRight)')
      popovers.forEach((item) => {
        item.parentNode.parentNode.remove()
      })
    }
  
  const showPop = ref(false)
  // const clearPopover = () => {
  //   props.tableData.forEach((item) => {
  //     // item._optsPopoverVisible = false
  //   })
  // }
  const handleOverPop = (record) => {
    showPop.value = true
    // record._optsPopoverVisible = true
    // setTimeout(() => {
    //   clearOtherPops()
    // }, 100)
  }
  /** popover显隐相关（end） **/
  onMounted(() => {
    // calcOptWidth()
    nextTick(() => {
      calcOptWidth()
    })
    // window.addEventListener('click', clearPopover)
    // window.addEventListener('wheel', clearPopover)
  })
  onUnmounted(() => {
    btnWidths.value.length = 0
    // window.removeEventListener('click', clearPopover)
    // window.removeEventListener('wheel', clearPopover)
  }) 

  const decideShowStr = (data) => {
    if (data === 0) return data
    return data ?? '-'
  }
</script>

<style lang="scss">
  .surely-table-cell {
    font-family: 'misans-Regular';
    color: #081225a6;
  }
  .surely-table-cell-text-ellipsis {
    > div {
      text-overflow: ellipsis;
      overflow: hidden;
    }
  }
  .custom-table-cell-operations {
    .surely-table-cell-content {
      white-space: nowrap !important;
    }
    .ant-btn-sm,
    .ant-btn-link {
      padding: 0 6px;
      + .ant-btn-sm,
      + .ant-btn-link {
        margin-left: 6px;
      }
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
  .p-table-cell__inner:has(.main-table-operations) {
    width: 100%;
    .main-table-operations {
      display: flex;
      justify-content: start;
      align-items: center;
      .my-opts-popover-icon {
        cursor: default !important;
        flex-grow: 10;
        justify-content: flex-end;
      }
      >*:not(.my-opts-popover-icon) {
        >* {
          padding-left: 0;
          padding-right: 14px;
        }
      }
    }
  }
  .ant-popover:has(#main-table-opts-content) {
    width: auto !important;
    &:not(.ant-popover-placement-bottomRight,.ant-popover-placement-topRight) {
      display: none;
    }
  }
</style>
