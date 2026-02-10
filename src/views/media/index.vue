<template>
  <div class="media-list">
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
      :column="tableColumns"
      unique-key-name="id"
      :searchForm="searchForm"
      :dataSet="tableData"
      :pageObj="pageObj"
      :loading="tableLoading"
      :operations="operations"
      :headerOps="headerOps"
      @pageChange="opts.pageChange"
    />
    <UploadModal @refresh="handleRefresh" ref="uploadModalRef" />
  </div>
</template>

<script setup name="mediaList">
  import { Button, Modal, Image, Tag } from 'ant-design-vue'
  import { DynamicTable } from '@wanxiang/ant-design-vue'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import useTable from '@/components/MainView/utils/useTableBasic'
  import * as apis from '@/api/media'
  import UploadModal from './components/UploadModal.vue'
  import { useMessage } from '@/hooks/message'
  import MediaPreview from './components/MediaPreview.vue'
  import { getMimeTypes } from '@/api/media'

  const uploadModalRef = ref()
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
    fetchlist: apis.getMediaList
  })

  // 表格列定义
  const tableColumns = reactive([
    {
      title: '预览',
      dataIndex: 'url-preview',
      fieldStatue: 'show',
      isCustome: true,
      component: MediaPreview,
      attrs(record) {
        return {
          record
        }
      }
    },
    {
      title: '下载链接',
      dataIndex: 'url',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '文件名',
      dataIndex: 'name',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '文件类型',
      dataIndex: 'mimeType',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '存储目录',
      dataIndex: 'directory',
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
      title: '上传时间',
      dataIndex: 'createTime',
      fieldStatue: 'show',
      type: 'rangeDate',
      valuetype: 'timestamp',
      format: 'YYYY-MM-DD HH:mm:ss'
    }
  ])

  const mimeTypes = ref([])

  // 查询的数据字段
  const searchFields = reactive([
    {
      title: '文件名',
      dataIndex: 'name',
      isSearch: true,
      type: 'input'
    },
    {
      title: '文件类型',
      dataIndex: 'mimeType',
      isSearch: true,
      type: 'select',
      options: mimeTypes
    },
    {
      title: '存储目录',
      dataIndex: 'directory',
      isSearch: true,
      type: 'input'
    }
  ])

  // table的行内操作按钮
  const operations = reactive([
    {
      key: 'delete',
      isCustome: true,
      component: Button,
      text() {
        return '删除'
      },
      ons(record) {
        return {
          click() {
            apis
              .deleteMedia([record.id])
              .then(() => {
                useMessage().success('删除成功')
                handleRefresh()
              })
              .catch((err) => {
                console.error(err)
              })
          }
        }
      },
      attrs() {
        return {
          type: 'link',
          size: 'small'
        }
      }
    },
    // {
    //   key: 'download',
    //   isCustome: true,
    //   component: Button,
    //   text() {
    //     return '下载'
    //   },
    //   ons(record) {
    //     return {
    //       click() {
    //         window.open(record.url)
    //       }
    //     }
    //   },
    //   attrs() {
    //     return {
    //       type: 'link',
    //       size: 'small'
    //     }
    //   }
    // }
  ])

  // table的表头操作按钮
  const headerOps = [
    {
      optionName: '上传文件',
      key: 'upload',
      isCustome: false,
      emitName: 'openUpload',
      component: Button,
      text: (keys) => '上传素材',
      attrs: (keys) => {
        return {
          type: 'primary'
        }
      },
      ons: (keys, emit) => {
        return {
          click: handleUpload
        }
      }
    },
    {
      optionName: '批量删除',
      key: 'batchDelete',
      isCustome: false,
      emitName: 'openUpload',
      component: Button,
      text: (keys) => '批量删除',
      attrs: (keys) => {
        const selectedIds = tableRef?.value?.selectKeys.selectedRowKeys
        if (selectedIds?.length === 0) {
          return {
            type: 'primary',
            danger: true,
            disabled: true
          }
        }
        return {
          type: 'primary',
          danger: true
        }
      },
      ons: (keys, emit) => {
        return {
          click: handleBatchDelete
        }
      }
    }
  ]

  function handleBatchDelete() {
    Modal.confirm({
      title: '确认删除',
      content: '确定删除这些文件？删除后不可恢复',
      okText: '确认',
      cancelText: '取消',
      okType: 'danger',
      onOk: () => {
        const selectedIds = tableRef?.value?.selectKeys.selectedRowKeys
        apis
          .deleteMedia(selectedIds)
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

  function handleUpload() {
    uploadModalRef.value.openDialog?.()
  }

  function handleRefresh() {
    opts.value.query?.()
  }

  onMounted(() => {
    opts.value.query?.()
    getMimeTypes().then((res) => {
      mimeTypes.value = res.data.map((item) => ({
        label: item,
        value: item
      }))
    })
  })
</script>

<style scoped>
  .media-list {
    padding: 24px;
  }
</style>
