<template>
  <div class="api-log-container">
    <!-- 搜索组件 -->
    <SearchComp
      v-model="searchForm"
      :column="searchFields"
      :btnList="btnList"
      :loading="tableLoading"
      @query="opts.query"
      @resetQuery="opts.resetQuery"
    ></SearchComp>

    <!-- 动态表格 -->
    <DynamicTable
      tableTitle="API日志列表"
      ref="tableRef"
      :column="tableColumns"
      :searchForm="searchForm"
      :dataSet="tableData"
      :pageObj="pageObj"
      :loading="tableLoading"
      :operations="operations"
      :headerOps="headerOps"
      @pageChange="opts.pageChange"
    />

    <!-- 详情弹窗 -->
    <a-modal v-model:open="detailModalVisible" title="API日志详情" width="80%" :footer="null">
      <div v-if="currentLogDetail" class="log-detail">
        <a-descriptions :column="2" bordered>
          <a-descriptions-item label="ID">{{ currentLogDetail.id }}</a-descriptions-item>
          <a-descriptions-item label="请求方法">
            <a-tag :color="getMethodColor(currentLogDetail.method)">
              {{ currentLogDetail.method }}
            </a-tag>
          </a-descriptions-item>
          <a-descriptions-item label="请求路径" :span="2">{{
            currentLogDetail.path
          }}</a-descriptions-item>
          <a-descriptions-item label="状态码">
            <a-tag :color="getStatusCodeColor(currentLogDetail.statusCode)">
              {{ currentLogDetail.statusCode }}
            </a-tag>
          </a-descriptions-item>
          <a-descriptions-item label="响应时间"
            >{{ currentLogDetail.responseTime }}ms</a-descriptions-item
          >
          <a-descriptions-item label="客户端IP">{{
            currentLogDetail.clientIp
          }}</a-descriptions-item>
          <a-descriptions-item label="用户">{{
            currentLogDetail.user?.nickname || currentLogDetail.user?.username
          }}</a-descriptions-item>
          <a-descriptions-item label="站点">{{
            currentLogDetail.site?.name || '-'
          }}</a-descriptions-item>
          <a-descriptions-item label="创建时间" :span="2">
            {{ formatDateTime(currentLogDetail.createTime) }}
          </a-descriptions-item>
        </a-descriptions>

        <div class="detail-section" v-if="currentLogDetail.query">
          <h4>查询参数</h4>
          <pre class="json-content">{{ formatJson(currentLogDetail.query) }}</pre>
        </div>

        <div class="detail-section" v-if="currentLogDetail.headers">
          <h4>请求头信息</h4>
          <pre class="json-content">{{ formatJson(currentLogDetail.headers) }}</pre>
        </div>

        <div class="detail-section" v-if="currentLogDetail.requestBody">
          <h4>请求体数据</h4>
          <pre class="json-content">{{ formatJson(currentLogDetail.requestBody) }}</pre>
        </div>

        <div class="detail-section error-section" v-if="currentLogDetail.errorMessage">
          <h4>错误信息</h4>
          <pre class="error-content">{{ currentLogDetail.errorMessage }}</pre>
        </div>
      </div>
    </a-modal>
  </div>
</template>

<script setup name="apiLog">
  import { ref, reactive, onMounted, computed, h, watch } from 'vue'
  import { message, Modal, Button, Tag } from 'ant-design-vue'
  import useTable from '@/components/MainView/utils/useTableBasic'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import DateRange from '@/components/DateRange'
  import dayjs from 'dayjs'
  import { DynamicTable } from '@wanxiang/ant-design-vue'
  import * as apis from '@/api/admin/apiLog'

  const btnList = reactive({
    list: true
  })

  const {
    searchForm,
    dataSet: tableData,
    tableRef,
    opts,
    tableLoading,
    pageObj
  } = useTable({
    fetchlist: apis.getApiLogList
  })

  // 详情弹窗
  const detailModalVisible = ref(false)
  const currentLogDetail = ref(null)

  // 批量操作
  const cleanupLoading = ref(false)

  // 颜色函数
  const getMethodColor = (method) => {
    const colors = {
      GET: 'green',
      POST: 'blue',
      PUT: 'orange',
      DELETE: 'red',
      PATCH: 'purple'
    }
    return colors[method] || 'default'
  }

  const getStatusCodeColor = (code) => {
    if (code >= 200 && code < 300) return 'green'
    if (code >= 300 && code < 400) return 'blue'
    if (code >= 400 && code < 500) return 'orange'
    if (code >= 500) return 'red'
    return 'default'
  }

  // 表格列定义
  const tableColumns = reactive([
    {
      title: 'ID',
      dataIndex: 'id',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '请求方法',
      dataIndex: 'method',
      fieldStatue: 'show',
      width: 100,
      isCustome: true,
      component: Tag,
      attrs: (record) => ({
        color: getMethodColor(record.method),
        textContent: record.method
      })
    },
    {
      title: '请求路径',
      dataIndex: 'path',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '状态码',
      dataIndex: 'statusCode',
      fieldStatue: 'show',
      width: 100,
      isCustome: true,
      component: Tag,
      attrs: (record) => ({
        color: getStatusCodeColor(record.statusCode),
        textContent: record.statusCode
      })
    },
    {
      title: '响应时间',
      dataIndex: 'responseTime',
      fieldStatue: 'show',
      width: 120,
      sorter: true,
      isCustome: true,
      component: h('span'),
      attrs: (record) => {
        return {
          textContent: record.responseTime ? `${record.responseTime}ms` : '-'
        }
      }
    },
    {
      title: '客户端IP',
      dataIndex: 'clientIp',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '用户',
      dataIndex: 'user',
      fieldStatue: 'show',
      width: 120,
      isCustome: true,
      component: h('span'),
      attrs: (record) => {
        const user = record.user
        return {
          textContent: user ? user.nickname || user.username : '-'
        }
      }
    },
    {
      title: '站点',
      dataIndex: 'site',
      fieldStatue: 'show',
      width: 120,
      isCustome: true,
      component: h('span'),
      attrs: (record) => {
        const site = record.site
        return {
          textContent: site ? site.name : '-'
        }
      }
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      fieldStatue: 'show',
      width: 180,
      isCustome: true,
      component: h('span'),
      attrs: (record) => {
        return {
          textContent: record.createTime ? formatDateTime(record.createTime) : '-'
        }
      }
    }
  ])

  // table的行内操作按钮
  const operations = reactive([
    {
      key: 'detail',
      isCustome: true,
      component: Button,
      text() {
        return '详情'
      },
      ons(record) {
        return {
          click() {
            handleViewDetail(record)
          }
        }
      },
      attrs() {
        return {
          type: 'link',
          size: 'small'
        }
      }
    }
  ])

  // table的表头操作按钮
  const headerOps = reactive([
    {
      optionName: '批量删除',
      key: 'batchDelete',
      isCustome: true,
      component: Button,
      text: (keys) => '批量删除',
      attrs: (keys) => {
        const selectedRecords = tableRef.value?.selectedRecords || []
        return {
          type: 'primary',
          danger: true,
          disabled: !selectedRecords || selectedRecords.length === 0
        }
      },
      ons: (keys, emit) => {
        return {
          click: () => {
            const selectedRecords = tableRef.value?.selectedRecords || []
            if (selectedRecords.length > 0) {
              const selectedIds = selectedRecords.map((record) => record.id)
              confirmBatchDelete(selectedIds)
            }
          }
        }
      }
    },
    {
      optionName: '清理过期日志',
      key: 'cleanup',
      isCustome: true,
      component: Button,
      text: (keys) => '清理过期日志',
      attrs: (keys) => {
        return {
          loading: cleanupLoading.value
        }
      },
      ons: (keys, emit) => {
        return {
          click: () => handleCleanup()
        }
      }
    }
  ])

  // 查询字段配置
  const searchFields = ref([
    {
      title: '请求方法',
      dataIndex: 'method',
      isSearch: true,
      type: 'select',
      options: [
        { label: 'GET', value: 'GET' },
        { label: 'POST', value: 'POST' },
        { label: 'PUT', value: 'PUT' },
        { label: 'DELETE', value: 'DELETE' },
        { label: 'PATCH', value: 'PATCH' }
      ],
      attrs: {
        placeholder: '请选择请求方法'
      }
    },
    {
      title: '请求路径',
      dataIndex: 'path',
      isSearch: true,
      type: 'input',
      attrs: {
        placeholder: '请输入请求路径'
      }
    },
    {
      title: '状态码',
      dataIndex: 'statusCode',
      isSearch: true,
      type: 'select',
      options: [
        { label: '200', value: 200 },
        { label: '201', value: 201 },
        { label: '400', value: 400 },
        { label: '401', value: 401 },
        { label: '403', value: 403 },
        { label: '404', value: 404 },
        { label: '500', value: 500 }
      ],
      attrs: {
        placeholder: '请选择状态码'
      }
    },
    {
      title: '客户端IP',
      dataIndex: 'clientIp',
      isSearch: true,
      type: 'input',
      attrs: {
        placeholder: '请输入IP地址'
      }
    },
    {
      title: '创建时间',
      isSearch: true,
      isCustome: true,
      component: DateRange,
      attrs: () => ({}),
      ons: (searchForm) => ({
        change: (val) => {
          if (!val || val.length === 0) {
            searchForm.startTime = undefined
            searchForm.endTime = undefined
          } else {
            searchForm.startTime = dayjs(val[0]).format('YYYY-MM-DDTHH:mm:ss')
            searchForm.endTime = dayjs(val[1]).format('YYYY-MM-DDTHH:mm:ss')
          }
        }
      })
    }
  ])

  // 查看详情
  const handleViewDetail = async (record) => {
    try {
      const { data } = await apis.getApiLogDetail(record.id)
      currentLogDetail.value = data
      detailModalVisible.value = true
    } catch (error) {
      message.error('获取日志详情失败')
    }
  }

  // 批量删除
  const handleBatchDelete = () => {
    const selectedRecords = tableRef.value?.selectedRecords || []
    if (selectedRecords.length > 0) {
      const selectedIds = selectedRecords.map((record) => record.id)
      confirmBatchDelete(selectedIds)
    }
  }

  // 确认批量删除
  const confirmBatchDelete = (ids) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除选中的 ${ids.length} 条日志记录吗？`,
      onOk: async () => {
        try {
          await apis.deleteApiLogs({ ids })
          message.success('删除成功')
          opts.value.query()
        } catch (error) {
          message.error('删除失败')
        }
      }
    })
  }

  // 清理过期日志
  const handleCleanup = () => {
    Modal.confirm({
      title: '确认清理',
      content: '确定要清理30天前的过期日志吗？此操作不可恢复。',
      onOk: async () => {
        try {
          cleanupLoading.value = true
          await apis.cleanupApiLogs({ days: 30 })
          message.success('清理成功')
          opts.value.query()
        } catch (error) {
          message.error('清理失败')
        } finally {
          cleanupLoading.value = false
        }
      }
    })
  }

  // 其他工具函数

  const formatDateTime = (dateTime) => {
    return dayjs(dateTime).format('YYYY-MM-DD HH:mm:ss')
  }

  const formatJson = (jsonStr) => {
    try {
      return JSON.stringify(JSON.parse(jsonStr), null, 2)
    } catch {
      return jsonStr
    }
  }

  // 监控数据变化
  watch(
    tableData,
    (newData) => {
      console.log('API Log Data:', newData)
      if (newData && newData.items) {
        console.log('First item:', newData.items[0])
      }
    },
    { immediate: true, deep: true }
  )

  onMounted(() => {
    opts.value.query?.()
  })
</script>

<style scoped lang="less">
  .log-detail {
    .detail-section {
      margin-top: 16px;

      h4 {
        margin-bottom: 8px;
        color: #1890ff;
      }

      .json-content {
        background: #f5f5f5;
        padding: 12px;
        border-radius: 4px;
        max-height: 300px;
        overflow-y: auto;
        font-family: 'Courier New', monospace;
        font-size: 12px;
        white-space: pre-wrap;
        word-break: break-all;
      }

      &.error-section .error-content {
        background: #fff2f0;
        border: 1px solid #ffccc7;
        color: #ff4d4f;
        padding: 12px;
        border-radius: 4px;
        max-height: 200px;
        overflow-y: auto;
      }
    }
  }
</style>
