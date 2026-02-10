<template>
  <div class="article-list">
    <SearchComp
      v-model="searchForm"
      :column="searchFields"
      :btnList="btnList"
      :loading="tableLoading"
      @query="opts.query"
      @resetQuery="opts.resetQuery"
    ></SearchComp>
    <DynamicTable
      tableTitle="数据列表"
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

<script setup name="ArticleList">
  import { onMounted, reactive, ref } from 'vue'
  import useTable from '@/components/MainView/utils/useTableBasic'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import DateRange from '@/components/DateRange'
  import dayjs from 'dayjs'
  import { DynamicTable } from '@wanxiang/ant-design-vue'
  import * as apis from '@/api/article'
  import Form from './components/form.vue'
  import { useMessage } from '@/hooks/message'
  import { Modal, Button, Image } from 'ant-design-vue'

  const formRef = ref()
  const btnList = reactive({
    list: true
  })

  const {
    searchForm,
    dataSet: tableData,
    tableRef,
    // modalState,
    // addQueryForm,
    // addRef,
    opts,
    tableLoading,
    pageObj
  } = useTable({
    fetchlist: apis.getArticleList
  })

  // 表格列定义
  const tableColumns = reactive([
    {
      title: '文章标题',
      dataIndex: 'title',
      fieldStatue: 'show',
      type: 'input'
    },
    {
      title: '封面图片',
      dataIndex: 'imageUrl',
      fieldStatue: 'show',
      isCustome: true,
      component: Image,
      attrs: (record) => ({
        width: '50px',
        // height: '45px',
        src: record.imageUrl? `${record.imageUrl}?x-image-process=image/resize,w_150`:'',
        preview: {
          src: record.imageUrl,
        }
      })
    },
    {
      title: '分类',
      dataIndex: 'categories',
      fieldStatue: 'show',
      component: h('span'),
      isCustome: true,
      attrs: (record) => {
        return {
          textContent: record.categories.map((item) => item.category.name).join(',')
        }
      }
    },
    {
      title: '标签',
      dataIndex: 'tags',
      fieldStatue: 'show',
      component: h('span'),
      attrs: (record) => {
        return {
          textContent: record.tags.map((item) => item.tag.name).join(',')
        }
      }
    },
    {
      title: 'URL标识',
      dataIndex: 'slug',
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
        { label: '禁用', value: 0 }
      ]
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
      title: '创建时间',
      dataIndex: 'createTime',
      fieldStatue: 'show',
      type: 'date',
      format: 'YYYY/MM/DD HH:mm:ss',
      valuetype: 'timestamp'
    }
  ])

  // 查询的数据字段
  const searchFields = ref([
    {
      title: '文章标题',
      dataIndex: 'title',
      isSearch: true,
      type: 'input'
    },
    {
      title: '文章分类',
      dataIndex: 'categoryIds',
      isSearch: true,
      type: 'selectMultiple',
      options: [] // 需要从后端获取分类列表
    },
    {
      title: '文章标签',
      dataIndex: 'tagIds',
      isSearch: true,
      type: 'selectMultiple',
      options: [] // 需要从后端获取标签列表
    },
    {
      title: '状态',
      dataIndex: 'status',
      isSearch: true,
      type: 'select',
      options: [
        { label: '启用', value: 1 },
        { label: '禁用', value: 0 }
      ]
    },
    {
      title: '发布时间',
      // dataIndex: 'publishTime',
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
              searchForm.publishTimeStart = undefined
              searchForm.publishTimeEnd = undefined
              return
            } else {
              searchForm.publishTimeStart = dayjs(val[0])
                .startOf('day')
                .format('YYYY-MM-DD HH:mm:ss')
              searchForm.publishTimeEnd = dayjs(val[1]).endOf('day').format('YYYY-MM-DD HH:mm:ss')
            }
          }
        }
      }
    }
  ])

  // table的行内操作按钮
  const operations = reactive([
    {
      optionName: '修 改',
      key: 'edit',
      isCustome: false,
      emitName: 'openEdit',
      permission: 'article:update'
    },
    {
      key: 'delete',
      isCustome: true,
      component: Button,
      permission: 'article:delete',
      text() {
        return '删除'
      },
      ons(record) {
        return {
          click() {
            Modal.confirm({
              title: '确认删除',
              content: '确定删除此文章？删除后不可恢复',
              okText: '确认',
              cancelText: '取消',
              okType: 'danger',
              onOk: () => {
                apis
                  .deleteArticle(record.id)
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
      permission: 'article:create',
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

  const getCategoryOptions = async () => {
    const { data } = await apis.getArticleCategoryList({ current: 1, size: 500 })
    searchFields.value[1].options = data.items.map((item) => ({
      label: item.name,
      value: item.id
    }))
  }

  const getTagOptions = async () => {
    const { data } = await apis.getTagList({ current: 1, size: 500 })
    searchFields.value[2].options = data.items.map((item) => ({ label: item.name, value: item.id }))
  }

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
    getCategoryOptions()
    getTagOptions()
    opts.value.query?.()
  })
</script>

<style lang="less" scoped></style>
