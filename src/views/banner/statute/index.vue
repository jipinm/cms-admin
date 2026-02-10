<template>
  <div class="banner-position">
    <!-- <SearchComp
      v-model="searchForm"
      :column="searchFields"
      :btnList="btnList"
      :loading="tableLoading"
      @query="opts.query"
      @resetQuery="opts.resetQuery"
    ></SearchComp> -->
    <DynamicTable
      ref="tableRef"
      disableSelect
      :column="tableColumns"
      :searchForm="searchForm"
      :optCount="3"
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

<script setup name="privacy">
  import { ref, reactive, computed } from 'vue'
  import { Button, Modal } from 'ant-design-vue'
  import { DynamicTable } from '@wanxiang/ant-design-vue'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import useTable from '@/components/MainView/utils/useTableBasic'
  import * as apis from '@/api/banner'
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
    fetchlist: apis.getStatuteList
  })

  // 表格列定义
  const tableColumns = reactive([
    {
      title: '版本',
      dataIndex: 'version',
      fieldStatue: 'show',
      component: 'a-tag',
      resizable: true,
      attrs: (record) => {
        return {
          color: record.isCurrent ? 'green' : 'blue'
        }
      },
      text: (record) => {
        return record.version
      }
    },
    {
      title: '修改时间',
      dataIndex: 'createTime',
      fieldStatue: 'show',
      type: 'date',
      format: 'YYYY/MM/DD HH:mm:ss',
      valuetype: 'timestamp'
    }
  ])

  // table的行内操作按钮
  const operations = reactive([
    {
      optionName: '查 看',
      permission: 'statute:read',
      key: 'edit',
      isCustome: false,
      emitName: 'openEdit'
    }
  ])

  // table的表头操作按钮
  const headerOps = computed(() => {
    const d = tableData.value || []
    return [
      {
        permission: 'statute:update',
        optionName: '修订法律政策',
        key: 'add',
        isCustome: false,
        emitName: 'openAdd',
        component: Button,
        text: (keys) => (d.length > 0 || tableLoading.value ? '修订法律政策' : '新 增'),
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
  })

  //     // 获取隐私政策列表
  // const getPrivacyLists = async () => {
  //   try {
  //     const { data } = await apis.getPrivacyList({ size: 500, current: 1 })
  //     if (data && data.items) {
  //       const options = data.items.map((item) => ({
  //         label: item.name,
  //         value: item.id
  //       }))
  //       searchFields[1].options = options
  //     }
  //   } catch (err) {
  //     console.error(err)
  //   }
  // }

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
    // getPrivacyLists()
    opts.value.query?.()
  })
</script>

<style scoped></style>
