<template>
  <a-form v-if="$slots.search" ref="queryRef" :model="state.queryForm" v-bind="formProps">
    <slot name="search" :get-data="getData" :model="state.queryForm" />
    <a-form-item :class="['mb-0 text-right', props.searchBlock ? '' : 'no-block']" label="">
      <a-space>
        <a-button @click="getDataList" type="primary"> 查询<SearchOutlined /> </a-button>
        <a-button @click="resetQuery" type="primary" ghost>重置<RedoOutlined /></a-button>
      </a-space>
    </a-form-item>
  </a-form>
  <div class="table">
    <div class="table-header" v-if="$slots.header || $slots.title">
      <slot name="title" />
      <slot name="header" />
    </div>
    <div class="table-wrapper">
      <a-table :columns="tableColsumns" @resizeColumn="handleResizeColumn" v-bind="tableProps" />
    </div>
  </div>
</template>
<script setup name="SearchTable">
  import { SearchOutlined, ReloadOutlined, RedoOutlined } from '@ant-design/icons-vue'
  const emit = defineEmits(['dataChange'])

  const props = defineProps({
    tableProps: {
      type: Object,
      default: () => ({})
    },
    columns: {
      type: Array,
      default: () => []
    },
    formProps: {
      type: Object,
      default: () => ({})
    },
    createdIsNeed: {
      type: Boolean,
      default: true
    },
    searchBlock: {
      type: Boolean,
      default: false
    },
    hasPage: {
      type: Boolean,
      default: true
    },
    getData: {
      type: Function
    },
    rowKey: {
      type: String
    }
  })

  // 定义变量内容
  const state = reactive({
    queryForm: {
      current: 1,
      pageSize: 10
    },
    total: 0,
    data: [],
    loading: false
  })
  // 搜索变量
  const queryRef = ref()

  const tableColsumns = ref([])
  watch(
    () => props.columns,
    (columns) => {
      tableColsumns.value = columns.map((val) => {
        return {
          ellipsis: true,
          resizable: true,
          ...val
        }
      })
    },
    {
      immediate: true
    }
  )
  const formProps = computed(() => {
    return {
      layout: 'inline',
      ...props.formProps
    }
  })
  const pagination = computed(() => {
    if (!props.hasPage) return false
    return {
      current: state.queryForm.current,
      pageSize: state.queryForm.pageSize,
      total: state.total,
      showSizeChanger: true,
      pageSizeOptions: ['10', '20', '30', '40', '50'],
      onShowSizeChange(current, pageSize) {
        state.queryForm.pageSize = pageSize
      },
      onChange(current, pageSize) {
        state.queryForm.current = current
        getDataList()
      }
    }
  })
  const tableProps = computed(() => {
    return {
      loading: state.loading,
      size: 'middle',
      // onResizeColumn(w, col) {
      //   col.width = w
      // },
      scroll: {
        scrollToFirstRowOnChange: true,
        x: 'max-content'
      },
      ...props.tableProps,
      // columns: toValue(tableColsumns),
      pagination: toValue(pagination),
      dataSource: state.data,
      rowKey: props.rowKey
    }
  })
  // 清空搜索条件
  const resetQuery = () => {
    state.queryForm.current = 1
    queryRef.value.resetFields()
    getDataList()
  }
  function handleResizeColumn(w, col) {
    col.width = w
  }
  function getDataList() {
    if (!props.getData) return Promise.reject()
    state.loading = true
    const params = { ...state.queryForm }
    if (!props.hasPage) {
      delete params.current
      delete params.pageSize
    }
    return props
      .getData(params)
      .then(({ data }) => {
        if (props.hasPage) {
          const { current, total, records } = data ?? {}
          state.data = records ?? []
          state.total = total
          state.queryForm.current = current
        } else {
          state.data = data ?? []
        }
        emit('dataChange', state.data)
      })
      .finally(() => {
        state.loading = false
      })
  }
  function getData() {
    state.queryForm.current = 1
    return getDataList()
  }
  onMounted(() => {
    if (props.createdIsNeed) getDataList()
  })
  defineExpose({
    refresh: getDataList,
    getData
  })
</script>
<style style="less" scoped>
  :deep(.ant-table-wrapper) .ant-table.ant-table-middle .ant-table-tbody > tr > td {
    padding: 0 8px;
    line-height: 44px;
    min-height: 44px;
  }
  .ant-form {
    background: #fff;
    padding: 12px 16px;
    position: relative;
  }
  .no-block {
    position: absolute;
    right: 16px;
    bottom: 12px;
  }
  /* .ant-form-inline {
    padding: 10px 0 18px;
  } */
  .table {
    background: #fff;
    margin-top: 12px;
    width: 100%;
    display: block;
  }
  :deep(.ant-table-content) > table {
    /* overflow: hidden; */
  }
  .table-wrapper {
    padding: 12px 16px;
  }
  .table-header {
    display: flex;
    justify-content: space-between;
    line-height: 32px;
    padding: 12px 16px;
    font-size: 16px;
    color: rgba(8, 18, 37, 0.88);
    border-bottom: 1px solid #f0f0f0;
  }

  :deep(.ant-btn) {
    display: flex;
    align-items: center;
  }
  :deep(.ant-table-wrapper) th:last-child .ant-table-resize-handle{
    right: 0px;
  }
</style>
