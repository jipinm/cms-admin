<!-- MainComponent.vue -->
<template>
  <SearchComp
    v-model="searchForm"
    :column="searchFiedls"
    :btnList="btnList"
    @query="opts.query"
    @resetQuery="opts.resetQuery"
  ></SearchComp>
  <TableComponent
    :column="column"
    :searchForm="searchForm"
    :dataSet="dataSet"
    :operations="operations"
    :headerOps="headerOps"
    ref="tableRef"
    :pageObj="pageObj"
    :loading="tableLoading"
    @openEdit="handleEdit"
    @openShow="opts.openShow"
    @pageChange="opts.pageChange"
    @resetPassword="opts.resetPassword"
    @lock="opts.lock"
    @unlock="opts.unlock"
    @viewLog="opts.viewLog"
  />
  <Form @refresh="handleRefresh" ref="formRef" />
</template>

<script setup name="Platform">
  import { onMounted, reactive } from 'vue'
  import ButtonwithDel from '@/components/ButtonwithDel'
  import useTable from './utils/sysUseTable.js'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import { Button, message } from 'ant-design-vue'
  import { headerButtons } from './utils/buttons'
  import { DynamicTable as TableComponent } from '@wanxiang/ant-design-vue'
  import { queryUserList, userChangeStatus, delObj } from '@/api/system/platform'
  import Form from './components/form'
  import { pageList } from '@/api/system/role'

  const btnList = reactive({
    list: true
  })
  // const { user_lock_flag, user_status } = useDict('user_lock_flag', 'user_status')
  // 需要在业务组件范围内维护的：column，addFiedls，searchFiedls，operations，headerOps
  // table的数据展示字段
  const column = reactive([
    {
      title: 'ID',
      dataIndex: 'id',
      fieldStatue: 'show',
      type: 'input',
      resizable: true
    },
    {
      title: '昵称',
      dataIndex: 'nickname',
      fieldStatue: 'show',
      type: 'input',
      resizable: true
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      fieldStatue: 'show',
      type: 'input',
      resizable: true
    },
    {
      title: '用户名',
      dataIndex: 'username',
      fieldStatue: 'show',
      type: 'input',
      resizable: true
    },
    {
      title: '角色',
      dataIndex: 'roles',
      fieldStatue: 'show',
      type: 'input',
      resizable: true
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      fieldStatue: 'show',
      type: 'input',
      resizable: true
    },
    {
      title: '状态',
      dataIndex: 'status',
      fieldStatue: 'show',
      type: 'select',
      options: [
        { label: '已禁用', value: 0 },
        { label: '已启用', value: 1 }
      ],
      resizable: true
    },
    {
      title: '最后一次登陆时间',
      dataIndex: 'lastLogin',
      fieldStatue: 'show',
      type: 'rangeDate',
      valuetype: 'timestamp',
      format: 'YYYY/MM/DD HH:mm:ss',
      resizable: true
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      fieldStatue: 'show',
      type: 'rangeDate',
      valuetype: 'timestamp',
      format: 'YYYY/MM/DD HH:mm:ss',
      resizable: true
    },
    {
      title: '创建人',
      dataIndex: 'createBy',
      fieldStatue: 'show',
      type: 'input',
      resizable: true
    }
  ])

  // 对话框的数据字段
  const addFiedls = reactive([])
  // 角色选项
  const roleOptions = ref([])
  const handleRole = () => {
    pageList({ size: 500, current: 1 }).then((res) => {
      roleOptions.value = res.data?.items?.map((item) => {
        return {
          label: item.name,
          value: item.id
        }
      })
    })
  }
  handleRole()

  // 查询的数据字段
  const searchFiedls = reactive([
    // 查询
    {
      title: '用户名',
      dataIndex: 'username',
      isSearch: true,
      type: 'input'
    },

    {
      title: '手机号',
      dataIndex: 'phone',
      isSearch: true,
      type: 'input'
    },
    {
      title: '昵称',
      dataIndex: 'nickname',
      isSearch: true,
      type: 'input'
    },
    {
      title: '角色',
      dataIndex: 'roleName',
      isSearch: true,
      type: 'select',
      options: roleOptions
    },
    {
      title: '状态',
      dataIndex: 'status',
      isSearch: true,
      type: 'select',
      options: [
        { label: '已启用', value: 1 },
        { label: '已禁用', value: '0' }
      ]
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      isSearch: true,
      type: 'rangeDate',
      valuetype: 'timestamp',
      searchKey: ['startTime', 'endTime'],
      format: 'YYYY-MM-DD'
    }
  ])

  // table的行内操作按钮
  const operations = reactive([
    {
      optionName: '编辑',
      key: 'edit',
      isCustome: false,
      permission: 'user:update',
      emitName: 'openEdit'
    },
    {
      optionName: '重置密码',
      permission: 'user:update',
      key: 'reset',
      isCustome: false,
      emitName: 'resetPassword'
    },
    {
      optionName: '禁用/启用',
      key: 'lockonUnlock',
      isCustome: true,
      permission: 'user:update',
      component: Button,
      attrs: (record) => {
        return {
          type: 'link',
          size: 'small'
        }
      },
      ons: (record, emit) => {
        return {
          click: () => {
            let arrIds = [record.id]

            if (record.status == 0) {
              userChangeStatus({ userIds: arrIds, status: 1 }).then((res) => {
                // 提示成功
                message.success('启用成功')
                opts.value.getFetchLits()
              })
            } else {
              userChangeStatus({ userIds: arrIds, status: 0 }).then((res) => {
                message.success('禁用成功')
                opts.value.getFetchLits()
              })
            }
          }
        }
      },
      text: (record) => {
        return record.status == 0 ? '启用' : '禁用'
      }
    },
    {
      optionName: '',
      key: 'delete',
      isCustome: true,
      emitName: '',
      permission: 'user:delete',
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
    }
  ])

  // table的表头操作按钮
  const headerOps = [
    {
      optionName: '新建',
      key: 'add',
      permission: 'user:create',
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
    },
    headerButtons.resetPassword,
    headerButtons.lock,
    headerButtons.unlock
  ]

  // 需要引入的状态和事件处理逻辑，由useTable统一维护，use可以传入apis，column和fields等进行操作
  const {
    searchForm,
    dataSet,
    open,
    modalState,
    addQueryForm,
    addRef,
    tableRef,
    tableLoading,
    pageObj,
    opts
  } = useTable(
    {
      fetchlist: queryUserList
    },
    column,
    addFiedls,
    searchFiedls,
    operations,
    headerOps
  )
  watch(searchForm, (val) => {
    console.log(val, searchForm, '+++++++++++++++++++++++')
  })
  onMounted(() => {
    // 获取初始数据
    opts.value.getFetchLits()
  })
  function handleRefresh() {
    // tableRef.value.refresh?.()
    opts.value.query()
  }
  const formRef = ref()
  function handleAdd() {
    formRef.value.openDialog?.()
  }
  function handleEdit(record) {
    formRef.value.openDialog?.(record.id)
  }
</script>
<style lang="less" scoped></style>
