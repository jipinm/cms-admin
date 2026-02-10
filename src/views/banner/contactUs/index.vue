<template>
  <div class="contactUs">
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
      :dataSet="tableData"
      :pageObj="pageObj"
      :loading="tableLoading"
      :operations="operations"
      :headerOps="headerOps"
      @openEdit="handleEdit"
      @openAdd="handleAdd"
      @pageChange="opts.pageChange"
    />
  </div>
</template>

<script setup name="contactUs">
  import { onMounted, reactive, h, toRaw } from 'vue'
  import useTable from '@/components/MainView/utils/useTableBasic'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import { DynamicTable } from '@wanxiang/ant-design-vue'
  import { contactUsList, delContactUs, exportContactUs } from '@/api/banner/contactUs'
  import { Modal, Button, Tag } from 'ant-design-vue'
  import { useMessage } from '@/hooks/message'
  import MaskPhone from '@/components/MaskPhone/index.vue'
  import { ExportOutlined } from '@ant-design/icons-vue'
  import YesTag from './YesTag.vue'
  import { useThemeConfig } from '@/stores/themeConfig'
  import { storeToRefs } from 'pinia'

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
    fetchlist: contactUsList
  })

  // 表格列定义
  const tableColumns = reactive([
    {
      title: '类型',
      dataIndex: 'type',
      fieldStatue: 'show',
      type: 'select',
      options: [
        { label: '商务合作', value: 'BUSINESS' },
        { label: '经销商合作', value: 'BUSINESS_DEALER' },
        { label: '大客户合作', value: 'BUSINESS_CORPORATE_FLEET' },
        { label: '供应技术合作', value: 'BUSINESS_SUPPLY_TECH' },
        { label: '品牌合作', value: 'BUSINESS_BRAND' },
        { label: '购车意向', value: 'PURCHASE_INTENTION' },
        { label: '服务支持', value: 'SERVICE_SUPPORT' },
        { label: '网站建设', value: 'WEBSITE_BUILDING' },
        { label: '预约试驾', value: 'TEST_DRIVE' }
      ]
    },
    {
      title: '国家',
      dataIndex: 'country',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '姓名',
      dataIndex: 'name',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      fieldStatue: 'show',
      type: 'component',
      component: MaskPhone,
      attrs: (record) => ({
        phone: record.phone,
        start: 3,
        end: 7
      }),
      cellSize: {
        width: 200
      }
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      fieldStatue: 'show',
      type: 'component',
      component: MaskPhone,
      attrs: (record) => ({
        phone: record.email,
        start: 3,
        end: 7
      })
    },
    {
      title: '经销商门店',
      dataIndex: 'dealer',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '区域',
      dataIndex: 'region',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '年销量',
      dataIndex: 'annualSalesVolume',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '预期购买日期',
      dataIndex: 'expectedPurchaseDate',
      fieldStatue: 'show',
      type: 'singleDate',
      format: 'YYYY-MM-DD'
    },
    {
      title: '邮政编码',
      dataIndex: 'postalCode',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '城市',
      dataIndex: 'city',
      fieldStatue: 'show',
      type: 'input'
    },
    // {
    //   title: 'CRM城市代码',
    //   dataIndex: 'crmCityCode',
    //   fieldStatue: 'show',
    //   type: 'input'
    // },
    {
      title: '车型',
      dataIndex: 'vehicleType',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '车架号',
      dataIndex: 'vehicleVin',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '车辆颜色',
      dataIndex: 'carColor',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '内容',
      dataIndex: 'message',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      fieldStatue: 'show',
      type: 'singleDate',
      resizable: true,
      valuetype: 'timestamp',
      format: 'YYYY/MM/DD HH:mm:ss'
    },
    {
      title: '隐私授权',
      fieldStatue: 'show',
      type: 'component',
      component: YesTag
    }
  ])

  // 查询的数据字段
  const searchFields = reactive([
    {
      title: '类型',
      dataIndex: 'type',
      isSearch: true,
      type: 'select',
      options: [
        { label: '商务合作', value: 'BUSINESS' },
        { label: '购车意向', value: 'PURCHASE_INTENTION' },
        { label: '服务支持', value: 'SERVICE_SUPPORT' },
        { label: '网站建设', value: 'WEBSITE_BUILDING' },
        { label: '预约试驾', value: 'TEST_DRIVE' },
        { label: '经销商合作', value: 'BUSINESS_DEALER' },
        { label: '大客户合作', value: 'BUSINESS_CORPORATE_FLEET' },
        { label: '供应技术合作', value: 'BUSINESS_SUPPLY_TECH' },
        { label: '品牌合作', value: 'BUSINESS_BRAND' }
      ]
    },
    {
      title: '姓名',
      dataIndex: 'name',
      isSearch: true,
      type: 'input'
    },
    {
      title: '手机号码',
      dataIndex: 'phone',
      isSearch: true,
      type: 'input'
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      isSearch: true,
      type: 'input'
    },
    {
      title: '经销商门店',
      dataIndex: 'dealer',
      isSearch: true,
      type: 'input'
    },
    {
      title: '区域',
      dataIndex: 'region',
      isSearch: true,
      type: 'input'
    },
    {
      title: '年销量',
      dataIndex: 'annualSalesVolume',
      isSearch: true,
      type: 'input'
    },
    {
      title: '预期购买日期',
      dataIndex: 'expectedPurchaseDate',
      isSearch: true,
      type: 'input'
    },
    {
      title: '邮政编码',
      dataIndex: 'postalCode',
      isSearch: true,
      type: 'input'
    },
    {
      title: '城市',
      dataIndex: 'city',
      isSearch: true,
      type: 'input'
    }
    // {
    //   title: 'CRM城市代码',
    //   dataIndex: 'crmCityCode',
    //   isSearch: true,
    //   type: 'input'
    // }
  ])

  // table的行内操作按钮
  const operations = reactive([
    {
      key: 'delete',
      isCustome: true,
      permission: 'contact-us:delete',
      component: Button,
      text() {
        return '删除'
      },
      ons(record) {
        return {
          click() {
            Modal.confirm({
              title: '确认删除',
              content: '确定删除此条数据？删除后不可恢复',
              okText: '确认',
              cancelText: '取消',
              okType: 'danger',
              onOk: () => {
                delContactUs(record.id)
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
      key: 'export',
      text: () => '导出',
      component: Button,
      attrs: () => ({
        type: 'primary',
        icon: h(ExportOutlined)
      }),
      ons: () => ({
        click: handleExport
      })
    }
  ]
  function handleRefresh() {
    opts.value.query?.()
  }

  async function handleExport() {
    try {
      // 获取 searchForm 的实际值
      const searchData = searchForm.value

      console.log('searchForm.value:', searchData)

      // 使用与列表查询相同的参数处理逻辑
      let submitForm = { ...searchData }

      // 删除空值，但保留 0 和 false
      Object.keys(submitForm).forEach((key) => {
        if (!submitForm[key] && submitForm[key] !== 0 && submitForm[key] !== false) {
          delete submitForm[key]
        }
      })

      console.log('导出参数:', submitForm) // 调试用

      const response = await exportContactUs(submitForm)

      // requestFile 返回的是完整的 response 对象，需要访问 response.data
      const blob = new Blob([response.data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'contact_us_' + new Date().toISOString().slice(0, 10) + '.xlsx'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      useMessage().success('导出成功')
    } catch (error) {
      console.error('导出失败:', error)
      useMessage().error('导出失败')
    }
  }

  onMounted(() => {
    opts.value.query?.()
  })
</script>

<style lang="less" scoped></style>
