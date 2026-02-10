<template>
  <div class="role">
    <SearchComp
      v-model="searchForm"
      :column="searchFiedls"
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
      :opt-count="4"
      :headerOps="headerOps"
      @openEdit="handleEdit"
      @openShow="handleShow"
      @openMenu="handleMenu"
      @pageChange="opts.pageChange"
    />
    <Form @refresh="handleRefresh" ref="formRef" />
    <Detail
      :id="roleMeta.id"
      :channel="roleMeta.roleChannel"
      v-model:open="openDetail"
      width="680px"
    />
    <Permession
      :id="roleMeta.id"
      :channel="roleMeta.roleChannel"
      v-model:open="openPermession"
      width="1000px"
    />
  </div>
</template>
<script setup name="Menu">
  import { Button, Input } from 'ant-design-vue'
  import { formatDateByDayjs } from '@/utils/formatTime'
  import ButtonwithDel from '@/components/ButtonwithDel'
  import { DynamicTable } from '@wanxiang/ant-design-vue'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import useTable from '@/components/MainView/utils/useTableBasic'
  import { pageList, delObj } from '@/api/system/role'
  import Form from './components/form'
  import Detail from './components/detail'
  import Permession from './components/permession'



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
    fetchlist: pageList
  })

  // 需要在业务组件范围内维护的：column，addFiedls，searchFiedls，operations，headerOps
  // table的数据展示字段
  const tableColumn = reactive([
    {
      title: '角色名称',
      dataIndex: 'name',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '角色标识',
      dataIndex: 'code',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '角色描述',
      dataIndex: 'description',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      fieldStatue: 'show',
      type: 'rangeDate',
      valuetype: 'timestamp',
      format: 'YYYY-MM-DD HH:mm:ss',
      resizable: true
    }
  ])

  // 查询的数据字段
  const searchFiedls = reactive([
    // 查询
    {
      title: '角色名称',
      dataIndex: 'name',
      isSearch: true,
      fieldStatue: 'hidden',
      isCustome: true,
      component: Input,
      attrs(searchForm) {
        return {
          placeholder: '请输入角色名称',
          maxLength: 50
        }
      },
      ons(searchForm) {
        return {}
      }
    },
    {
      title: '角色标识',
      dataIndex: 'code',
      isSearch: true,
      fieldStatue: 'hidden',
      isCustome: true,
      component: Input,
      attrs(searchForm) {
        return {
          placeholder: '请输入角色名称',
          maxLength: 50
        }
      },
      ons(searchForm) {
        return {}
      }
    },
  ])

  // table的行内操作按钮
  const operations = reactive([
    {
      optionName: '编辑',
      key: 'edit',
      permission: 'roles:update',
      isCustome: false,
      emitName: 'openEdit'
    },
    {
      optionName: '',
      key: 'delete',
      permission: 'roles:delete',
      isCustome: true,
      emitName: '',
      component: ButtonwithDel,
      isFolded: false,
      text: (record) => {
        return '删除'
      },
      attrs: (record) => {
        return {
          type: 'link',
          size: 'small',
          url: delObj,
          params: [record.id],
          onSuccess: handleRefresh
        }
      },
      // ons用来绑定按钮的触发事件（一般是click），注意需要传入emit函数进去
      ons: (record, emit) => {
        return {}
      }
    },
    {
      optionName: '分配菜单',
      key: 'menu',
      permission: 'roles:assign',
      isCustome: false,
      isFolded: false,
      emitName: 'openMenu'
    },
    {
      optionName: '查看',
      key: 'edit',
      permission: 'roles:read',
      isCustome: false,
      emitName: 'openShow'
    }

    // 自定义按钮的插入方式，需要填写component，text，attrs，ons
    // 此对象内容与业务组件完全解耦之后，可以脱离业务组件，单独开一个文件进行管理
  ])

  // table的表头操作按钮
  const headerOps = [
    {
      optionName: '新建',
      permission: 'roles:create',
      key: 'add',
      isCustome: false,
      emitName: 'openEdit',
      component: Button,
      text: (keys) => '新建',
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
  // const tableRef = ref()
  const formRef = ref()
  const roleMeta = ref({})
  const openDetail = ref(false)
  const openPermession = ref(false)
  function handleAdd() {
    formRef.value.openDialog?.()
  }
  function handleEdit(record) {
    formRef.value.openDialog?.(record.id)
  }
  function handleShow(record) {
    roleMeta.value = record
    openDetail.value = true
  }
  function handleMenu(record) {
    roleMeta.value = record
    openPermession.value = true
  }
  function handleRefresh() {
    // tableRef.value.refresh?.()
    opts.value.query()
  }
  onMounted(() => {
    opts.value.query()
  })
</script>
