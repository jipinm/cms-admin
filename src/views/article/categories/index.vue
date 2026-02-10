<!-- MainComponent.vue -->
<template>
  <div class="article-categories">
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
</template>

<script setup name="articleCategories">
  import { onMounted, reactive } from 'vue'
  import useTable from '@/components/MainView/utils/useTableBasic'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import { DynamicTable } from '@wanxiang/ant-design-vue'
  import * as apis from '@/api/article'
  import Form from './components/form.vue'
  import { Modal, Button } from 'ant-design-vue'
  import { useMessage } from '@/hooks/message'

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
    fetchlist: apis.getArticleCategoryList
  })

  // 表格列定义
  const tableColumns = reactive([
    {
      title: '分类名称',
      dataIndex: 'name',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '分类编码',
      dataIndex: 'slug',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '分类描述',
      dataIndex: 'description',
      fieldStatue: 'show',
      type: 'input'
    }
  ])

  // 查询的数据字段
  const searchFields = reactive([
    {
      title: '分类名称',
      dataIndex: 'name',
      isSearch: true,
      type: 'input'
    },
    {
      title: '分类编码',
      dataIndex: 'slug',
      isSearch: true,
      type: 'input'
    }
  ])

  // table的行内操作按钮
  const operations = reactive([
    {
      optionName: '修 改',
      permission: 'categories:update',
      key: 'edit',
      isCustome: false,
      emitName: 'openEdit'
    },
    {
      key: 'delete',
      isCustome: true,
      component: Button,
      permission: 'categories:delete',
      text() {
        return '删除'
      },
      ons(record) {
        return {
          click() {
            Modal.confirm({
              title: '确认删除',
              content: '确定删除此文章分类？删除后不可恢复',
              okText: '确认',
              cancelText: '取消',
              okType: 'danger',
              onOk: () => {
                apis
                  .deleteArticleCategory(record.id)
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
      permission: 'categories:create',
      key: 'add',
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
    formRef.value.openDialog?.('add')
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

<style lang="less" scoped></style>
