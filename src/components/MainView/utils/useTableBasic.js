// src/composables/useTableOperations.js
// 用于管理table，modal，search之间的逻辑和状态
import { ref } from 'vue'
import _ from 'lodash'
import dayjs from 'dayjs'
import { message, Modal } from 'ant-design-vue'

export default function useTableOperations(
  apis,
  column,
  addFiedls,
  searchFiedls,
  operations,
  headerOps
) {
  // 需要管理的状态
  const searchForm = ref({}) // table的查询form，同时也是search的查询form
  const dataSet = ref([]) // table的数据
  const open = ref(false) // 对话框的打开和关闭状态
  const modalState = ref('add') // 对话框的类型，查看编辑新增等
  const addQueryForm = ref({}) // 对话框的查询form（保存时发送的数据）
  const tableRef = ref(null) // table的ref
  const tableLoading = ref(false)
  const pageObj = ref({
    current: 1,
    pageSize: 10,
    total: 0
  })
  const field2Type = {}
  column?.forEach((item) => {
    field2Type[item.dataIndex] = item.type
  })
  addFiedls?.map((field) => {
    field.originDisabled = field.disabled
    field.originValidate = field.validate
    field.originHidden = field.hidden
  })
  const opts = ref({})
  opts.value.preprocessFields1 = (fields) => {
    return _.cloneDeep(fields)
  }

  // 默认情况
  opts.value.preprocessFields = opts.value.preprocessFields1

  opts.value.openEdit = (record) => {
    console.log('record edit', record)
    modalState.value = 'edit'
    addQueryForm.value = _.cloneDeep(record)
    // 对字段可视性，校验和禁用进行处理
    addFiedls.map((field) => {
      // field.validate = true
      // field.hidden = false
      field.validate = field.originValidate ?? true
      field.hidden = field.originHidden ?? false
      field.disabled = field.originDisabled
    })
    open.value = true
  }

  opts.value.openShow = (record) => {
    console.log('record show', record)
    modalState.value = 'show'
    addQueryForm.value = record
    addFiedls.map((field) => {
      // field.validate = false
      // field.hidden = false
      // field.disabled = true
      field.validate = field.originValidate ?? true
      field.hidden = field.originHidden ?? false
      field.disabled = field.originDisabled ?? true
    })
    open.value = true
  }

  opts.value.openAdd = (keys) => {
    modalState.value = 'add'
    addFiedls.map((field) => {
      field.validate = field.originValidate ?? true
      field.hidden = field.originHidden ?? false
      field.disabled = field.originDisabled
    })
    open.value = true
  }

  opts.value.pageChange = async (pageObj) => {
    console.log('pageChange', pageObj)
    // debugger
    opts.value.getFetchLits()
  }

  opts.value.downloadFromKeys = (keys) => {
    return 2904030424523
  }

  opts.value.download = async (keys) => {
    const blob = await apis.download({
      ...searchForm.value,
      keys
    })
    // 创建一个 DOMString，其中包含一个表示参数中传入的 Blob 对象的 URL
    const blobUrl = URL.createObjectURL(blob)
    // 创建一个a标签元素用于模拟下载，并设置相关属性
    const a = document.createElement('a')
    a.style.display = 'none'
    a.href = blobUrl
    // 设置下载文件的名称
    a.download = 'download.xls'
    // 将a标签添加到文档中
    document.body.appendChild(a)
    // 模拟点击a标签实现下载
    a.click()
    // 释放blobUrl对象
    URL.revokeObjectURL(blobUrl)
  }

  opts.value.onDownload = async (name) => {
    console.log('record download')
    const blob = await apis.download({
      ...searchForm.value
    })
    // 创建一个 DOMString，其中包含一个表示参数中传入的 Blob 对象的 URL
    const blobUrl = URL.createObjectURL(blob)
    // 创建一个a标签元素用于模拟下载，并设置相关属性
    const a = document.createElement('a')
    a.style.display = 'none'
    a.href = blobUrl
    // 设置下载文件的名称
    a.download = name + '.xls'
    // 将a标签添加到文档中
    document.body.appendChild(a)
    // 模拟点击a标签实现下载
    a.click()
    // 释放blobUrl对象
    URL.revokeObjectURL(blobUrl)
  }

  opts.value.whatTitle = () => {
    if (modalState.value === 'add') return '新增'
    if (modalState.value === 'edit') return '编辑'
    if (modalState.value === 'show') return '查看'
  }

  opts.value.toClose = (record) => {
    addQueryForm.value = {}
    open.value = false
  }

  opts.value.toSave = async (record) => {
    // 增加单个日期转换为时间戳功能
    const submitForm = _.cloneDeep(addQueryForm.value)
    console.log('submitForm', submitForm)
    for (const key in submitForm) {
      if (field2Type[key] === 'singleDate') {
        submitForm[key] = dayjs(submitForm[key]).valueOf()
      }
    }
    if (modalState.value === 'add') {
      apis
        .addData(submitForm)
        .then((res) => {
          if (res.code == 0) {
            message.success('添加成功')
            opts.value.toClose()
            opts.value.getFetchLits()
            return
          }
        })
        .catch((err) => {
          //重复提示
          // message.error(err.msg || '添加失败')
        })
    } else if (modalState.value === 'edit') {
      apis
        .editData(submitForm)
        .then((res) => {
          if (res.code === 0) {
            message.success('修改成功')
            opts.value.toClose()
            opts.value.getFetchLits()
            return
          }
        })
        .catch((err) => {
          //重复提示
          // message.error(err.msg || '编辑失败')
        })
    } else {
      opts.value.toClose()
      opts.value.getFetchLits()
    }
  }

  opts.value.addFormChange = (newVal) => {
    console.log('formChange', newVal)
    addQueryForm.value = newVal
    console.log(addQueryForm.value)
  }

  opts.value.query = async () => {
    console.log('query', searchForm.value)
    pageObj.value.current = 1
    opts.value.getFetchLits()
  }

  opts.value.getFetchLits = async (dontClearSelect) => {
    // 如果不设置dontClearSelect，则每次请求都清空选中项
    if (dontClearSelect) tableRef.value?.clearSelect()
    // 请求时状态要从true和false改为0和1
    let submitForm = _.cloneDeep(searchForm.value)
    Object.keys(submitForm).forEach((key) => {
      if (searchForm.value[key] === true) submitForm[key] = 1
      else if (searchForm.value[key] === false) submitForm[key] = 0
      else submitForm[key] = searchForm.value[key]
    })

    // 将时间范围字段改为时间戳范围
    searchFiedls?.forEach((item) => {
      if (item.type == 'rangeDate') {
        if (submitForm[item.dataIndex]) {
          submitForm[item.searchKey[0]] = dayjs(submitForm[item.dataIndex][0]).valueOf()
          submitForm[item.searchKey[0]] = new Date(submitForm[item.searchKey[0]])
            .setHours(0, 0, 0, 0)
            .valueOf()
          submitForm[item.searchKey[1]] = dayjs(submitForm[item.dataIndex][1]).valueOf()
          submitForm[item.searchKey[1]] = new Date(submitForm[item.searchKey[1]])
            .setHours(23, 59, 59, 0)
            .valueOf()
        }
      }
    })
    if (!apis.fetchlist) return
    tableLoading.value = true
    submitForm = {
      ...submitForm,
      current: pageObj.value.current,
      size: pageObj.value.pageSize
    }
    try {
      // 删除submitForm中多余的key
      Object.keys(submitForm).forEach((key) => {
        if (!submitForm[key] && submitForm[key] !== 0) delete submitForm[key]
      })
      const res = await apis.fetchlist(submitForm)
      if (res.code == 0) {
        if (res.data && res.data.items) {
          if (res.data.current != 1 && res.data.items.length == 0) {
            // opts.value.query()
            return
          }
        }
        if (!res.data) return //防止res.data为空
        const data = res.data?.items ? res.data?.items : res.data
        pageObj.value.total = res.data?.total
        dataSet.value = data.map((item) => {
          for (const key in item) {
            if (Object.prototype.hasOwnProperty.call(item, key)) {
              if (field2Type[key] == 'boolean') {
                // 接口值0和1要转换为true和false
                if (['0', '1'].includes(item[key]))
                  item[key] = Number(item[key]) === 0 ? false : true
                else item[key] = !!item[key]
              }
            }
          }
          return item
        })
        pageObj.value.current = res.data.current
        pageObj.value.total = res.data.total
      }
    } finally {
      tableLoading.value = false
      console.log('loading')
    }
  }

  opts.value.resetQuery = () => {
    searchForm.value = {}
    opts.value.query()
  }

  opts.value.searchFormChange = (newVal) => {
    console.log('searchFormChange', newVal)
    searchForm.value = newVal
  }

  opts.value.onDisable = (record) => {
    console.log('disable', record)
  }

  opts.value.onDeleteByIds = async (keys) => {
    console.log('deleteByIds', keys)
    const submitIds = []
    keys.forEach((key) => {
      // 在dataset里面去查code
      const id = key.split('_')[0]
      const productCode = dataSet.value.find((item) => item.id == id).code
      submitIds.push({ id: id, productCode: productCode })
    })
    Modal.confirm({
      title: '确认删除吗?',
      content: '此操作将删除该数据, 是否继续?',
      onOk: async () => {
        try {
          await apis.deleteDatas(submitIds)
        } catch (e) {
          message.error('删除失败', e.msg)
        } finally {
          opts.value.getFetchLits()
        }
      }
    })
  }

  return {
    // 状态
    searchForm,
    dataSet,
    open,
    modalState,
    addQueryForm,
    tableRef,
    pageObj,
    tableLoading,

    // 方法
    opts
  }
}
