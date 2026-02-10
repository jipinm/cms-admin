<template name="main-table">
  <!-- 表格上头有一行东西，包含显示选择多少数据，和自定义按钮（导出，新增等等） -->
  <!-- {{ props.column }} -->
  <!-- {{ loading }} -->
  <!-- {{ dragSelectKeys }} -->
  <a-row
    :gutter="10"
    style="margin-top: 10px; margin-bottom: 10px"
  >
    <a-col
      :span="rowSelection.selectedRowKeys.length > 0 ? 2 : 0"
      style="display: flex; align-items: center"
      v-if="rowSelection.selectedRowKeys.length > 0"
    >
      <span>{{ selectTitle }}</span>
    </a-col>
    <!-- <a-col :span="rowSelection.selectedRowKeys.length > 0 ? 2 : 4">
        <a-button @click="openFieldsConfig">字段配置</a-button>
      </a-col> -->
    <a-col :span="1.5">
      <a-button @click="openFieldsConfig">字段配置</a-button>
    </a-col>
    <a-col
      :span="13"
      style="text-align: left"
    >
      <template
        v-for="(i, k) in headerOps"
        :key="k"
      >
        <!-- 自定义按钮，需要传的参数是选中的所有数据的key，所有选中的key是需要前端维护的，但是选中数据不一定 -->
        <component
          :is="i.component"
          v-bind="i.attrs(rowSelection.selectedRowKeys)"
          v-on="i.ons(rowSelection.selectedRowKeys, emit)"
          >{{ i.text(rowSelection.selectedRowKeys) }}</component
        >&nbsp;
      </template>
    </a-col>
    <a-col
      :span="5"
      style="display: flex; align-items: center; text-align: right"
    >
      <slot></slot>
    </a-col>
  </a-row>
  <a-table
    :key="tableKey"
    :data-source="tableData"
    :columns="columnCopy"
    :row-selection="rowSelection"
    :loading="loading"
    :pagination="pageObj"
    bordered
    :scroll="tableWidth"
    :class="randomName"
    row-class-name="table-row"
    size="small"
    @change="pageChange"
    @resizeColumn="handleResizeColumn"
  >
    <template #bodyCell="{ text, column, record }">
      <div
        @mouseover="onOverField(record, column.dataIndex, text)"
        @mousedown="onDownField(record, column.dataIndex, text)"
        @mouseup="onUpField(record, column.dataIndex, text)"
        style="user-select: none; height: 100%; display: flex; align-items: center"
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
          <span>{{ record[column.dataIndex] }}</span>
        </div>
        <div v-else-if="['date', 'rangeDate', 'singleDate'].includes(column.type)">
          {{
            column.valuetype == 'timestamp'
              ? dayjs(Number(record[column.dataIndex])).format(column.format)
              : record[column.dataIndex]
          }}
        </div>
        <div v-else-if="column.type === 'select'">
          <a-tag
            v-if="
              (column.translate == undefined || column.translate == true) &&
              column.options?.find((item) => item.value == record[column.dataIndex])
            "
            :color="record[column.dataIndex] == 0 ? 'red' : 'green'"
            >{{
              column.options?.find((item) => item.value == record[column.dataIndex])?.label
            }}</a-tag
          >
          <view v-else>{{ record[column.dataIndex] }}</view>
        </div>
        <div v-else-if="column.type === 'operations'">
          <template v-for="opt in operations">
            <template v-if="!opt.disabled || opt.disabled !== true">
              <!-- 预设按钮，link样式，点击之后直接发送信号 -->
              <a-button
                :key="opt.key"
                type="link"
                size="small"
                v-if="!opt.isCustome"
                @click="$emit(opt.emitName, record)"
              >
                {{ opt.optionName }}
              </a-button>
              <!-- 自定义按钮 -->
              <component
                :key="opt.key + 'custome'"
                :is="opt.component"
                v-bind="opt.attrs(record)"
                v-on="opt.ons(record, emit)"
                v-else
                >{{ opt.text(record) }}</component
              >
            </template>
          </template>
        </div>
        <!-- 自定义字段显示 -->
        <div v-else-if="column.component">
          <component
            :is="column.component"
            v-bind="column.attrs(record)"
            v-on="column.ons ? column.ons(record, emit) : {}"
            >{{ column.text(record) }}</component
          >
        </div>
      </div>
    </template>
  </a-table>
  <!-- {{ pageObj }} -->
  <a-pagination
    v-model:current="pageObj.current"
    v-model:page-size="pageObj.pageSize"
    :page-size-options="[1, 10, 20, 50, 100, 200]"
    show-quick-jumper
    show-size-changer
    show-less-items
    :total="pageObj.total"
    :show-total="() => `共 ${pageObj.total} 条`"
    @change="pageChange"
    style="float: right; margin-top: 10px; margin-right: 10px"
  />
  <FieldsConfig
    v-model:open="fieldsConfigOpen"
    :fields="state.column"
    @save="fieldsConfigSave"
  />
</template>
<script setup name="main-table">
  import { ref, onMounted, reactive, computed, watch } from 'vue'
  import { useRouter } from 'vue-router'
  import dayjs from 'dayjs'
  import cryptoJs from 'crypto-js'

  import CherySwitch from '../../libs/switch.vue'
  import FieldsConfig from '../fields-config.vue'

  const props = defineProps({
    column: {
      type: Array,
      default: () => []
    },
    operations: {
      type: Array,
      default: () => []
    },
    headerOps: {
      type: Array,
      default: () => []
    },
    // fetchList，传入queryForm，传出data
    fetchlist: {
      type: Function,
      default: () => {
        return () => {}
      }
    },
    searchForm: {
      type: Object,
      default: () => {
        return {}
      }
    },
    dataSet: {
      type: Array,
      default: () => []
    },
    pageObj: {
      type: Object,
      default: () => {
        return {}
      }
    },
    loading: {
      type: Boolean,
      default: false
    }
  })

  // 这里不定义需要发送信号的名称，也能发送自定义信号
  const emit = defineEmits([])

  const queryForm = ref(props.searchForm)
  const addQueryForm = reactive({})
  const state = reactive({
    loading: false,
    column: []
  })
  const pageObj = reactive(props.pageObj)
  const rowSelection = reactive({
    selectedRowKeys: [],
    onChange: (selectedRowKeys) => {
      rowSelection.selectedRowKeys = selectedRowKeys
      emit('onSelect', selectedRowKeys)
    }
  })
  const router = useRouter()
  // 唯一标识
  let key = ''
  const fieldsConfigOpen = ref(false)
  const tableKey = ref(1)

  const selectTitle = computed(() => {
    return `已选择 ${rowSelection.selectedRowKeys.length || 0} 条数据`
  })

  // 监听并设置tableData
  const tableData = ref([])
  watch(props, (newVal) => {
    tableData.value = newVal.dataSet
    // 每次data变化的时候，也要发送select事件
    emit('onSelect', rowSelection.selectedRowKeys)
    setKeys()
  })

  const tableWidth = computed(() => {
    return { x: props.column.length * 120, y: 450 }
  })

  const pageChange = (page, pageSize) => {
    pageObj.current = page
    pageObj.pageSize = pageSize
    emit('pageChange', pageObj)
  }

  // 将列宽保存在本地，需要防抖
  let flag = 1
  const handleResizeColumn = async (w, col) => {
    col.width = w
    const myFlag = flag
    flag++
    setTimeout(() => {
      if (myFlag + 1 !== flag) return
      try {
        localStorage.setItem(key, JSON.stringify(state.column))
      } catch (e) {
        console.error(e)
        localStorage.setItem(key, JSON.stringify(ref(state.column)))
      }
    }, 300)
  }

  const setKeys = () => {
    setTimeout(() => {
      tableData?.value.map((item, index) => {
        item.key = `${item.id}_${index}_${pageObj.pageSize}_${pageObj.current}`
      })
    })
  }
  onMounted(async () => {
    key =
      'column' +
      router.currentRoute.value.fullPath +
      ' ' +
      (await cryptoJs.MD5(JSON.stringify(props.column)))

    reload()
    // setTimeout(() => {
    //   document.querySelector('.ant-pagination.ant-pagination-mini').remove()
    // })
  })

  const reload = () => {
    //获取每个字段的类型

    state.column = props.column.filter((item) => item.fieldStatue === 'show')
    if (props.operations.length > 0) {
      state.column.push({
        title: '操作',
        dataIndex: 'operations',
        fieldStatue: 'show',
        type: 'operations',
        resizable: true,
        width: 200,
        fixed: 'right',
        ellipsis: true
      })
    }
    loadColumnGeo()
  }

  const loadColumnGeo = async () => {
    // 从本地加载列宽，列排序和fix，唯一标识：route + column的hash
    // console.log('router', router.currentRoute.value.fullPath, JSON.stringify(props.column))
    let column = localStorage.getItem(key)
    if (!column) return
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
  }

  // 需要一个列副本
  const columnCopy = computed(() => {
    state.column.forEach((item) => {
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
    try {
      localStorage.setItem(key, JSON.stringify(state.column))
    } catch (e) {
      console.error(e)
      localStorage.setItem(key, JSON.stringify(ref(state.column)))
    }
    // window.location.reload()
    // 每次保存之后要重新加载
    tableKey.value += 1
    reload()
  }

  const randomName = `table-${Math.floor(Math.random() * 1000000)} main-view-table`
  // 列选中功能
  const tableCellClass = ref('table-cell-normal')
  const dragSelectKeys = ref([]) // 选中的行的keys
  let keyToText = {}
  let dragSelectProp = '' // 选中的列
  let propIndex = 0
  let dragStartKey = ''
  let dragEndKey = ''
  let mouseDownFlag = false
  const decideClass = (record, prop) => {
    if (dragSelectKeys.value.includes(record.key) && prop == dragSelectProp)
      return 'table-cell-selected'
    else return 'table-cell-normal'
  }
  const onDownField = (record, prop, text) => {
    propIndex = Object.keys(record).findIndex((item) => item == prop)
    mouseDownFlag = true
    keyToText = {}
    dragSelectProp = prop
    dragSelectKeys.value = []
    dragStartKey = record.key
    keyToText[record.key] = text
  }

  const fillTexts = (texts, start, end, propIndex) => {
    // const cells = document.querySelectorAll(`.${randomName} .`)
    // console.log('cells', cells)
  }

  const selectKeys = () => {
    dragSelectKeys.value = []
    const texts = []
    const startIndex = tableData.value.findIndex((item) => item.key == dragStartKey)
    const endIndex = tableData.value.findIndex((item) => item.key == dragEndKey)
    const [upIndex, downIndex] = [startIndex, endIndex].sort((a, b) => a - b)
    fillTexts(texts, upIndex, downIndex, propIndex)
    for (let i = 0; i < tableData.value.length; i++) {
      if (upIndex <= i && i <= downIndex) {
        dragSelectKeys.value.push(tableData.value[i].key)
        texts.push(tableData.value[i][dragSelectProp])
      }
    }
    navigator.clipboard.writeText(texts.join(','))
  }

  const onUpField = (record, prop, text) => {
    mouseDownFlag = false
    dragEndKey = record.key
    keyToText[record.key] = text
    selectKeys()
  }

  const onOverField = (record, prop, text) => {
    dragEndKey = record.key
    keyToText[record.key] = text
    if (mouseDownFlag) selectKeys()
    // console.log('text', text)
  }

  defineExpose({
    tableData,
    addQueryForm,
    queryForm,
    state,
    pageObj,
    selectKeys: rowSelection
  })
</script>

<style scoped>
  .table-cell-selected {
    background-color: #e6e6fa;
    height: 100%;
  }
  .table-row {
    height: 30px;
    background-color: aqua;
  }
  :deep(.ant-table-cell) {
    padding: 0 !important;
    text-indent: 10px !important;
    height: 40px;
    .ant-table-cell-content {
      height: 100%;
      display: flex !important;
      align-items: center;
      font-weight: bold;
    }
    .ant-tag {
      text-indent: 0;
    }
  }
  :deep(.ant-table-cell.ant-table-selection-column) {
    text-indent: 0 !important;
  }
  :deep(.ant-table-body) {
    height: 400px !important;
  }
</style>
