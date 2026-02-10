<template>
  <div class="dict-config">
    <TypeTableLayout :leftTypeProp="leftTypeProp">
      <div class="dict-config-content">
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
          :optCount="3"
          :column="tableColumns"
          :searchForm="searchForm"
          :dataSet="tableData"
          :pageObj="pageObj"
          :loading="tableLoading"
          :operations="operations"
          :headerOps="headerOps"
          @openEdit="handleEdit"
          @openAdd="handleAdd"
          @pageChange="opts.pageChange"
        />
        <Form @refresh="handleRefresh" ref="formRef" />
      </div>
    </TypeTableLayout>
  </div>
</template>

<script setup name="dictConfig">
  import { Button, Modal } from 'ant-design-vue'
  import { DynamicTable } from '@wanxiang/ant-design-vue'
  import TypeTableLayout from '@/components/TypeTableLayout/index.vue'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import useTable from '@/components/MainView/utils/useTableBasic'
  import * as apis from '@/api/dictionary'
  import Form from './components/form.vue'
  import TypeForm from './components/typeForm.vue'
  import { useMessage } from '@/hooks/message'
  import * as siteApis from '@/api/admin/site'

  const formRef = ref()
  const btnList = reactive({
    list: true
  })

  const {
    searchForm,
    dataSet: tableData,
    tableRef,
    modalState,
    addQueryForm,
    addRef,
    opts,
    tableLoading,
    pageObj
  } = useTable({
    fetchlist: apis.getDictionaryItemList
  })

  // 字典类型管理配置
  const leftTypeProp = {
    fields: ['dictType', 'description'],
    emptyText: '暂无字典类型数据',
    searchPlaceholder: '输入字典类型编码或描述',
    EditForm: TypeForm,
    loadFn: async (data) => {
      const result = await apis.getDictionaryTypeList(data)
      // 将数组格式转换为TypeTableLayout期望的格式
      return {
        data: {
          items: result.data || []
        }
      }
    },
    onSelectType: (v) => {
      searchForm.value.dictType = v.dictType
      opts.value.query()
    },
    onRemove: (id) => {
      return apis.deleteDictionaryType(id)
    }
  }

  // 表格列定义
  const tableColumns = reactive([
    {
      title: '字典标签',
      dataIndex: 'label',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '字典值',
      dataIndex: 'value',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '字典类型',
      dataIndex: 'dictType',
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
      title: '排序号',
      dataIndex: 'sortOrder',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      fieldStatue: 'show',
      type: 'date',
      format: 'YYYY/MM/DD HH:mm:ss',
      valuetype: 'timestamp'
    }
  ])

  // 查询的数据字段
  const searchFields = reactive([
    {
      title: '字典标签',
      dataIndex: 'label',
      isSearch: true,
      type: 'input'
    },
    {
      title: '字典值',
      dataIndex: 'value',
      isSearch: true,
      type: 'input'
    },
    {
      title: '字典类型',
      dataIndex: 'dictType',
      isSearch: true,
      type: 'input'
    }
  ])

  // table的行内操作按钮
  const operations = reactive([
    {
      optionName: '修 改',
      permission: 'dictionary:update',
      key: 'edit',
      isCustome: false,
      emitName: 'openEdit'
    },
    {
      key: 'delete',
      isCustome: true,
      permission: 'dictionary:delete',
      component: Button,
      text() {
        return '删除'
      },
      ons(record) {
        return {
          click(e) {
            Modal.confirm({
              title: '确认删除',
              content: '确定删除此字典项？删除后不可恢复',
              okText: '确认',
              cancelText: '取消',
              okType: 'danger',
              onOk: () => {
                apis
                  .deleteDictionaryItem(record.id)
                  .then(() => {
                    useMessage().success('删除成功')
                    handleRefresh()
                  })
                  .catch((err) => {
                    console.error(err)
                  })
              }
            })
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
    }
  ])

  // table的表头操作按钮
  const headerOps = [
    {
      optionName: '新 增',
      permission: 'dictionary:create',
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

  function handleAdd() {
    // 传递当前选中的字典类型
    const selectedDictType = searchForm.value.dictType
    formRef.value.openDialog?.('add', null, selectedDictType)
  }

  function handleEdit(record) {
    formRef.value.openDialog?.('edit', record)
  }

  function handleRefresh() {
    opts.value.query?.()
  }

  onMounted(() => {
    opts.value.query?.()
  })
</script>

<style scoped></style>
