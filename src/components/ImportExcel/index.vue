<template>
  <a-modal
    :open="props.open"
    :width="1000"
    :footer="null"
    :title="props.title"
    @update:open="handleVisible"
  >
    <div class="import-excel">
      <a-row>
        <a-col :span="12"><h3>导入文件</h3></a-col>
        <a-col :span="12" class="text-right"
          ><a-button type="link" size="small" @click="onDownloadTemp">下载导入模板</a-button></a-col
        >
      </a-row>
      <!-- {{ import_excel_type }} -->
      <FilePicker v-model:value="excel" :size="1024 * 1024 * 50" />
      <h3>导入时间</h3>
      <SearchComp
        v-model="searchForm"
        :column="searchFiedls"
        :btnList="btnList"
        :loading="tableLoading"
        @query="opts.query"
        @resetQuery="opts.resetQuery"
        @formChange="opts.searchFormChange"
      ></SearchComp>
      <DynamicTable
        :column="columns"
        :searchForm="searchForm"
        disableSelect
        ref="tableRef"
        unique-key-name="id"
        :dataSet="dataSet"
        :operations="operations"
        :headerOps="headerOps"
        :loading="tableLoading"
        :pageObj="pageObj"
        @pageChange="opts.pageChange"
        @onSelect="handleSelect"
      />
    </div>
  </a-modal>
</template>
<script setup name="ImportExcel">
  import { DownloadOutlined } from '@ant-design/icons-vue'
  import { h } from 'vue'
  import { Button, RangePicker } from 'ant-design-vue'
  import { importTeam } from '@/api/dealerMgt/supportTeam'
  import useTable from '@/components/MainView/utils/useTableBasic'
  import { DynamicTable } from '@wanxiang/ant-design-vue'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import FilePicker from '@/components/FilePicker'
  import { dateTimeStr, timeStr } from '@/utils/formatTime'
  import { uploadSDK } from '@/utils/uploadSDK'
  import { downBlobFile, downloadByUrl } from '@/utils/other'
  import {
    getTemporary,
    getTemplate,
    getSDKOptions,
    excelUploadLogPage,
    getFailLog
  } from '@/api/admin/oss'
  import dayjs from 'dayjs'
  import { useDict } from '@/hooks/dict'
  import DictTag from '@/components/DictTag'

  const emit = defineEmits(['confirm', 'update:open'])

  const { import_excel_type } = useDict('import_excel_type')

  const props = defineProps({
    open: {
      type: Boolean,
      default: false,
      required: false
    },
    title: {
      type: String,
      required: false
    },
    bizType: {
      type: String,
      required: false
    },
    params: {
      type: Object,
      default: () => ({})
    },
    uploadAction: {
      type: Function,
      required: false
    },
    logPath: {
      type: Function,
      default: '/admin'
    }
  })

  const {
    searchForm,
    dataSet,
    open,
    modalState,
    addQueryForm,
    addRef,
    tableRef,
    tableLoading,
    pageObj,
    opts
  } = useTable({
    fetchlist(params) {
      const newParams = {
        ...params
      }
      // delete newParams.current
      // delete newParams.size
      if (Array.isArray(newParams.createTime)) {
        newParams.beginTime = newParams.createTime[0]
        newParams.endTime = newParams.createTime[1]
        delete newParams.createTime
      }
      return excelUploadLogPage(props.logPath, {
        ...newParams,
        bizType: props.bizType
      })
      // if (typeof props.logAction == 'function') {
      //   return excelUploadLogPage({
      //     ...params
      //   })
      // } else {
      //   return Promise.resolve({})
      // }
    }
  })
  // 定义变量内容
  const excel = ref(null)
  const columns = computed(() => {
    const cols = [
      {
        title: '记录ID',
        dataIndex: 'id',
        fieldStatue: 'show',
        type: 'input',
        resizable: true,
        fixed: false
      },
      {
        title: '导入时间',
        dataIndex: 'createTime',
        fieldStatue: 'show',
        type: 'rangeDate',
        valuetype: 'timestamp',
        format: 'YYYY-MM-DD HH:mm:ss'
      },
      {
        title: '操作人',
        dataIndex: 'createBy',
        fieldStatue: 'show',
        type: 'input',
        resizable: true,
        fixed: false
      },
      // {
      //   title: '导入类型',
      //   dataIndex: 'email',
      //   fieldStatue: 'show',
      //   type: 'input',
      //   resizable: true,
      //   fixed: false
      // },
      {
        title: '文件名',
        dataIndex: 'fileName',
        type: 'input',
        fieldStatue: 'show',
        resizable: true,
        fixed: false
      },
      {
        title: '总数',
        dataIndex: 'totalCount',
        type: 'input',
        fieldStatue: 'show',
        resizable: true,
        fixed: false
      },
      {
        title: '状态',
        dataIndex: 'importStatus',
        fieldStatue: 'show',
        component: DictTag,
        text: (record) => {},
        attrs: (record) => {
          return {
            options: toValue(import_excel_type).map((val) => {
              return {
                ...val,
                color: val.value == '1' ? 'green' : 'pink'
              }
            }),
            value: record.importStatus
          }
        }
      }
    ]
    return cols
  })
  const headerOps = reactive([])
  const operations = reactive([
    {
      optionName: '下载',
      key: 'edit',
      isCustome: true,
      emitName: '',
      component: Button,
      text: (keys) => '下载',
      attrs: (keys) => {
        return {
          type: 'link',
          size: 'small'
        }
      },
      ons: (keys, emit) => {
        return {
          click: async () => {
            const params = {
              bucketName: keys.bucketName,
              relativePath: keys.dir + '/' + keys.fileName
            }
            let res = await getTemporary(params)
            downloadByUrl(res.data)
          }
        }
      }
    },
    {
      optionName: '失败源文件',
      key: 'edit',
      isCustome: true,
      emitName: '',
      component(pps) {
        return (pps.record?.failCount ?? 0) > 0
          ? h(
              Button,
              {
                type: 'link',
                size: 'small',
                onClick() {
                  downBlobFile(`${props.logPath}/excelUploadLog/export/${pps.record.id}`, {})
                }
              },
              () => '失败源文件'
            )
          : ''
      },
      text: (keys) => '失败源文件',
      attrs: (keys) => {
        return {
          record: keys
        }
      },
      ons: (keys, emit) => {
        return {
          click: () => {}
        }
      }
    }
  ])
  const searchFiedls = reactive([
    // 查询
    {
      title: '创建时间',
      dataIndex: 'createTime', //startCreateTime  endCreateTime
      span: 12,
      isSearch: true,
      isCustome: true,
      fieldStatue: 'hidden',
      component: {
        props: ['value'],
        emit: ['update:value'],
        inheritAttrs: false,
        setup(props, { emit }) {
          const attrs = useAttrs()
          const innerValue = computed({
            get() {
              if (Array.isArray(props.value)) {
                return props.value.map((v) => dayjs(v))
              } else if (typeof props.value == 'number') {
                return dayjs(props.value)
              } else {
                return props.value
              }
            },
            set(val) {
              if (Array.isArray(val)) {
                emit(
                  'update:value',
                  val.map((v) => v.startOf('second').valueOf())
                )
              } else if (dayjs.isDayjs(val)) {
                emit('update:value', val.startOf('second').valueOf())
              } else {
                emit('update:value', val)
              }
            }
          })
          return () =>
            h(RangePicker, {
              ...attrs,
              value: innerValue.value,
              'onUpdate:value': (val) => {
                innerValue.value = val
              }
            })
        }
      },
      attrs(searchForm) {
        return {
          showTime: {
            defaultValue: [dayjs('00:00:00', timeStr), dayjs('23:59:59', timeStr)]
          },
          format: dateTimeStr
        }
      },
      ons(searchForm) {
        return {}
      }
    }
    // 查询参数：有search
  ])

  watch(excel, (file) => {
    console.log(file, '11')
    console.log(excel, '22')
    if (file && typeof props.uploadAction == 'function') {
      uploadSDK(props.bizType, file, getSDKOptions).then(
        ({ bucketName, fileNameWithoutDir, originalName }) => {
          // console.log('上传文件', bucket, fileName)
          // debugger
          props
            .uploadAction(
              {
                ...props.params,
                bucketName,
                dir: props.bizType,
                fileName: fileNameWithoutDir,
                oriFileName: originalName
              },
              {
                file
              }
            )
            .then((res) => {
              opts.value.query?.()
            })
        }
      )
    }
  })
  watch(
    () => props.open,
    (open) => {
      if (open) {
        excel.value = null
        nextTick(() => {
          opts.value.query?.()
        })
      }
    }
  )
  const onDownloadTemp = async () => {
    // const params = {
    //   bizType: props.bizType
    // }
    // console.log('下载文件')
    // const res = await getTemplate(params);
    // console.log('getTemplate', res)
    const res = await getTemplate(props.bizType)
    console.log('下载参数', res)
    const bucketName = res.data.bucketName
    const relativePath = res.data.fileUrl
    // const fileName = res.data.fileName
    // const fileUrl = res.data.fileUrl

    // const fileUrl = 'https://' + res.data.bucketName + res.data.fileUrl

    const params = {
      bucketName: bucketName,
      relativePath: relativePath
    }

    const url = await getTemporary(params)
    console.log('下载url', url)
    // const blobUrl = URL.createObjectURL(url.data)

    downloadByUrl(url.data)
  }

  function handleVisible(isShow) {
    emit('update:open', isShow)
  }
</script>
<style lang="less" scoped>
  h3 {
    margin-top: 10px;
    font-size: 14px;
    font-weight: bold;
  }
  .import-excel {
    // padding-top: 16px;
    // background: #fff;
  }
</style>
