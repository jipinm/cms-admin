<template>
  <div class="site">
    <SearchComp
      v-model="searchForm"
      :column="searchFields"
      :btnList="btnList"
      :loading="tableLoading"
      @query="opts.query"
      @resetQuery="opts.resetQuery"
    ></SearchComp>
    <DynamicTable
      ref="tableRef"
      disableSelect
      :column="tableColumn"
      :searchForm="searchForm"
      :dataSet="dataSet"
      :pageObj="pageObj"
      :loading="tableLoading"
      :operations="operations"
      :headerOps="headerOps"
      @openEdit="handleEdit"
      :opt-count="2"
      @pageChange="opts.pageChange"
    />
    <Form @refresh="handleRefresh" ref="formRef" />
    <ConfirmDeleteContent @refresh="handleRefresh" ref="confirmDeleteRef" />
  </div>
</template>
<script setup name="site">
  import { Button, Modal } from 'ant-design-vue'
  import { DynamicTable } from '@wanxiang/ant-design-vue'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import useTable from '@/components/MainView/utils/useTableBasic'
  import * as apis from '@/api/admin/site'
  import Form from './components/form'
  import ConfirmDeleteContent from '@/views/system/site/components/ConfirmDeleteContent.vue'

  const confirmDeleteRef = ref()
  const btnList = reactive({
    list: true
  })

  const {
    searchForm,
    dataSet,
    tableRef,
    modalState,
    addQueryForm,
    addRef,
    opts,
    tableLoading,
    pageObj
  } = useTable({
    fetchlist: apis.listSites
  })

  const tableColumn = [
    {
      title: '名称',
      dataIndex: 'name',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '编码',
      dataIndex: 'code',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '域名',
      dataIndex: 'domain',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '描述',
      dataIndex: 'description',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: 'status',
      dataIndex: 'status',
      fieldStatue: 'show',
      type: 'select',
      options: [
        { label: '启用', value: 1 },
        { label: '停用', value: 0 }
      ]
    }
  ]

  // 查询的数据字段
  const searchFields = reactive([
    {
      title: '站点名称',
      dataIndex: 'name',
      isSearch: true,
      type: 'input'
    },
    {
      title: '站点编码',
      dataIndex: 'code',
      isSearch: true,
      type: 'input'
    },
    {
      title: '站点域名',
      dataIndex: 'domain',
      isSearch: true,
      type: 'input'
    }
  ])

  // table的行内操作按钮
  const operations = reactive([
    {
      optionName: '修 改',
      permission: 'site:update',
      key: 'add',
      isCustome: false,
      emitName: 'openEdit'
    },
    {
      permission: 'site:delete',
      key: 'add',
      isCustome: true,
      component: Button,
      text() {
        return '删除'
      },
      ons(record) {
        return {
          click() {
            confirmDeleteRef.value.openDialog(record)
          }
        }
      },
      attrs() {
        return {
          type: 'link',
          size: 'small',
          danger: true
        }
      }
    },
  ])

  // table的表头操作按钮
  const headerOps = [
    {
      permission: 'site:create',
      optionName: '新 增',
      key: 'add',
      isCustome: false,
      emitName: 'openAdd',
      component: Button,
      text: (keys) => '新 增',
      attrs: (keys) => {
        return {
          type: 'primary'
        }
      },
      ons: (keys, emit) => {
        return {
          click: handleAdd
        }
      }
    }
  ]
  const formRef = ref()
  const individuationRef = ref()
  // const openDetail = ref(false)
  // const openPermession = ref(false)
  function handleAdd() {
    formRef.value.openDialog?.('add')
  }

  function handleEdit(record) {
    formRef.value.openDialog?.('edit', record)
  }

  function handleIndividuation(record) {
    individuationRef.value.openDialog?.(record)
  }

  function handleRefresh() {
    opts.value.query?.()
  }

  onMounted(() => {
    opts.value.query?.()
  })
</script>
