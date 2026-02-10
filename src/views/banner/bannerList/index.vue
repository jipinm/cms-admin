<template>
  <div class="banner-list">
    <TypeTableLayout :leftTypeProp="leftTypeProp">
      <div class="banner-list">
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
          :optCount="3"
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
        <Form @refresh="handleRefresh" ref="formRef" />
      </div>
    </TypeTableLayout>
  </div>
</template>

<script setup name="bannerList">
  import { Button, Modal, Image } from 'ant-design-vue'
  import { DynamicTable } from '@wanxiang/ant-design-vue'
  import TypeTableLayout from '@/components/TypeTableLayout/index.vue'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import useTable from '@/components/MainView/utils/useTableBasic'
  import * as apis from '@/api/banner'
  import Form from './components/form.vue'
  import { useMessage } from '@/hooks/message'
  import VideoPreview from '@/components/VideoPreview'
  import PositionForm from '../bannerPosition/components/form.vue'
  import dayjs from 'dayjs'

  const formRef = ref()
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
    fetchlist: apis.getBannerList
  })

  //配置分类
  const leftTypeProp = {
    fields: ['name', 'code'],
    emptyText: '暂无分类数据',
    searchPlaceholder: '输入分类名称或编码',
    EditForm: PositionForm,
    loadFn: (data) => {
      return apis.getBannerPositionList(data)
    },
    onSelectType: (v) => {
      searchForm.value.positionId = v.id
      opts.value.query()
    },
    onRemove: (id) => {
      return apis.deleteBannerPosition(id)
    }
  }

  // 表格列定义
  const tableColumns = reactive([
    {
      title: '标题',
      dataIndex: 'title',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '图片',
      dataIndex: 'image',
      fieldStatue: 'show',
      isCustome: true,
      component: Image,
      attrs(record) {
        return {
          width: 50,
          src: record.image
        }
      }
    },
    {
      title: '移动端图片',
      dataIndex: 'imageMobile',
      fieldStatue: 'show',
      isCustome: true,
      component: Image,
      attrs(record) {
        return {
          width: 50,
          src: record.imageMobile
        }
      }
    },
    {
      title: '视频',
      dataIndex: 'video',
      fieldStatue: 'show',
      isCustome: true,
      component: VideoPreview,
      attrs(record) {
        return {
          videoUrl: record.video,
          width: '80px',
          height: '45px'
        }
      }
    },
    {
      title: '链接',
      dataIndex: 'url',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '排序',
      dataIndex: 'sort',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '发布时间',
      dataIndex: 'publishTime',
      fieldStatue: 'show',
      component: h('span'),
      attrs: (record) => {
        return {
          textContent: record.publishTime
            ? dayjs(record.publishTime).format('YYYY/MM/DD HH:mm')
            : '-'
        }
      }
    },
    {
      title: '自定义json',
      dataIndex: 'jsondef',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '分类名称',
      dataIndex: 'positionName',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '分类编码',
      dataIndex: 'positionCode',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '状态',
      dataIndex: 'status',
      fieldStatue: 'show',
      type: 'select',
      options: [
        { label: '启用', value: 1 },
        { label: '停用', value: 0 }
      ]
    }
  ])

  // 查询的数据字段
  const searchFields = reactive([
    {
      title: '标题',
      dataIndex: 'title',
      isSearch: true,
      type: 'input'
    }
    // {
    //   title: '分类',
    //   placeholder: '请选择配置位置',
    //   dataIndex: 'positionId',
    //   isSearch: true,
    //   type: 'select',
    //   options: []
    // }
  ])

  // 获取Banner位置列表
  const getBannerPositions = async () => {
    try {
      const { data } = await apis.getBannerPositionList({ size: 500, current: 1 })
      if (data && data.items) {
        const options = data.items.map((item) => ({
          label: item.name,
          value: item.id
        }))
        searchFields[1].options = options
      }
    } catch (err) {
      console.error(err)
    }
  }

  // table的行内操作按钮
  const operations = reactive([
    {
      permission: 'banner:update',
      optionName: '修 改',
      key: 'edit',
      isCustome: false,
      emitName: 'openEdit'
    },
    {
      key: 'delete',
      permission: 'banner:delete',
      isCustome: true,
      component: Button,
      text() {
        return '删除'
      },
      ons(record) {
        return {
          click() {
            Modal.confirm({
              title: '确认删除',
              content: '确定删除此Banner？删除后不可恢复',
              okText: '确认',
              cancelText: '取消',
              okType: 'danger',
              onOk: () => {
                apis
                  .deleteBanner(record.id)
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
      permission: 'banner:create',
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

  function handleAdd() {
    // 传递当前选中的分类ID
    const selectedPositionId = searchForm.value.positionId
    formRef.value.openDialog?.('add', null, selectedPositionId)
  }

  function handleEdit(record) {
    formRef.value.openDialog?.('edit', record)
  }

  function handleRefresh() {
    opts.value.query?.()
  }

  onMounted(() => {
    getBannerPositions()
    opts.value.query?.()
  })
</script>
