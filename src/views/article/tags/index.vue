<template>
  <div class="article-tags">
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
      :column="tableColumns"
      :optCount="3"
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

<script setup name="articleTags">
  import { onMounted, reactive, ref } from 'vue'
  import useTable from '@/components/MainView/utils/useTableBasic'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import { DynamicTable } from '@wanxiang/ant-design-vue'
  import { Button, Modal } from 'ant-design-vue'
  import * as apis from '@/api/article'
  import Form from './components/form.vue'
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
    fetchlist: apis.getTagList
  })

  const tableColumns = reactive([
    {
      title: '标签名称',
      dataIndex: 'name',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '标签别名',
      dataIndex: 'slug',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      fieldStatue: 'show',
      type: 'date',
      format: 'YYYY-MM-DD HH:mm:ss',
      valuetype: 'timestamp'
    }
  ])

  const searchFields = reactive([
    {
      title: '标签名称',
      dataIndex: 'name',
      isSearch: true,
      type: 'input'
    },
    {
      title: '标签别名',
      dataIndex: 'slug',
      isSearch: true,
      type: 'input'
    }
  ])

  const operations = reactive([
    {
      optionName: '修 改',
      permission: 'tags:update',
      key: 'edit',
      isCustome: false,
      emitName: 'openEdit'
    },
    {
      key: 'delete',
      isCustome: true,
      component: Button,
      permission: 'tags:delete',
      text() {
        return '删除'
      },
      ons(record) {
        return {
          click() {
            Modal.confirm({
              title: '确认删除',
              content: '确定删除此标签？删除后不可恢复',
              okText: '确认',
              cancelText: '取消',
              okType: 'danger',
              onOk: () => {
                apis
                  .deleteTag(record.id)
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

  const headerOps = [
    {
      optionName: '新 增',
      key: 'add',
      emitName: 'openAdd',
      component: Button,
      permission: 'tags:create',
      text: () => '新 增',
      attrs: () => ({
        type: 'primary'
      }),
      ons: () => ({
        click: handleAdd
      })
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
