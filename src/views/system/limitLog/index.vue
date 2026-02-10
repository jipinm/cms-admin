<template>
  <div class="limit-log-container">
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
      :searchForm="searchForm"
      :dataSet="logList"
      :pageObj="pageObj"
      :loading="tableLoading"
      @pageChange="opts.pageChange"
    />
  </div>
</template>

<script setup name="limitLog">
  import { ref, reactive, onMounted } from 'vue'
  import useTable from '@/components/MainView/utils/useTableBasic'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import DateRange from '@/components/DateRange'
  import dayjs from 'dayjs'
  import { DynamicTable } from '@wanxiang/ant-design-vue'
  import * as apis from '@/api/admin/limitLog'

  const btnList = reactive({
    list: true
  })

  const {
    searchForm,
    dataSet: logList,
    tableRef,
    opts,
    tableLoading,
    pageObj
  } = useTable({
    fetchlist: apis.getLimitLogList
  })

  // 表格列定义
  const tableColumns = reactive([
    {
      title: '序号',
      dataIndex: 'id',
      fieldStatue: 'show',
      width: 100
    },
    {
      title: 'ip地址',
      dataIndex: 'ip',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '请求参数',
      dataIndex: 'body',
      fieldStatue: 'show',
      ellipsis: true,
      type: 'input'
    },
    {
      title: '方法名称',
      dataIndex: 'method',
      type: 'input',
      fieldStatue: 'show',
      ellipsis: true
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

  // 查询的数据字段
  const searchFields = ref([
    {
      title: 'ip地址',
      dataIndex: 'ip',
      isSearch: true,
      type: 'input'
    },
    {
      title: '请求参数',
      dataIndex: 'body',
      isSearch: true,
      type: 'input'
    },
    {
      title: '方法名称',
      dataIndex: 'method',
      isSearch: true,
      type: 'input'
    },

    {
      title: '发布时间',
      isSearch: true,
      isCustome: true,
      component: DateRange,
      attrs: function () {
        return {}
      },
      ons: function (searchForm) {
        return {
          change: function (val) {
            if (!val || val.length == 0) {
              searchForm.createTimeStart = undefined
              searchForm.createTimeEnd = undefined
              return
            } else {
              // 传给后端改成时间戳
              searchForm.createTimeStart = dayjs(val[0]).unix()
              searchForm.createTimeEnd = dayjs(val[1]).unix()
            }
          }
        }
      }
    }
  ])

  onMounted(() => {
    opts.value.query?.()
  })
</script>

<style scoped lang="less">
  .limit-log-container {
    background-color: #fff;
    padding: 20px;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
</style>
