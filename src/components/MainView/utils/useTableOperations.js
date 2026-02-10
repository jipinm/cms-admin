// src/composables/useTableOperations.js
// 用于管理table，modal，search之间的逻辑和状态
import { ref } from 'vue'

export default function useTableOperations(apis) {
  // 需要管理的状态
  const searchForm = ref({}) // table的查询form，同时也是search的查询form
  const dataSet = ref({}) // table的数据
  const open = ref(false) // 对话框的打开和关闭状态
  const modalState = ref('100') // 对话框的类型，查看编辑新增等
  const addQueryForm = ref({}) // 对话框的查询form（保存时发送的数据）
  const addRef = ref(null) // 对话框的ref，用来进行校验和清除校验的

  // 处理状态的逻辑，以下是默认的事件处理函数，如果开发组件时需要重写函数，则可以在导入时选择不导入对应的函数
  // 还可以对此use模块进行二次封装（继承）
  // 使用opts对所有方法进行包装的原因是方便后续继承的use对处理函数的修改（如果直接定义函数会导致依赖函数无法更新的问题）
  const opts = ref({})
  opts.value.openEdit = (record) => {
    console.log('record edit', record)
    modalState.value = '010'
    open.value = true
  }

  opts.value.openShow = (record) => {
    console.log('record show', record)
    modalState.value = '001'
    open.value = true
  }

  opts.value.openAdd = (keys) => {
    console.log('record add', keys)
    modalState.value = '100'
    open.value = true
  }

  opts.value.downloadFromKeys = (keys) => {
    return 2904030424523
  }

  opts.value.download = async (keys) => {
    console.log('record download', keys)
    console.log('download')
    const blob = opts.value.downloadFromKeys({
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

  opts.value.whatTitle = () => {
    if (modalState.value === '100') return '新增'
    if (modalState.value === '010') return '编辑'
    if (modalState.value === '001') return '查看'
  }

  opts.value.toClose = (record) => {
    console.log('record close', record)
    open.value = false
  }

  opts.value.toSave = async () => {
    try {
      const valid = await addRef.value.validateForm()
      console.log('record save', valid)
      opts.value.toClose()
    } catch (e) {
      console.error('validate error', e)
    }
  }

  opts.value.addFormChange = (newVal) => {
    console.log('formChange', newVal)
    addQueryForm.value = newVal
    console.log(addQueryForm.value)
  }

  opts.value.query = async () => {
    console.log('query', searchForm.value)
    dataSet.value = await apis.fetchlist({...searchForm.value})
  }

  opts.value.resetQuery = () => {
    // 这里重置查询时，子组件进行了queryRef.value.resetFields()操作，作用是将列表清空，并重置校验，列表清空的同时就会触发searchFormChange
    // 因此不需要在这里重置searchForm的值了，如果重置了会有问题
    console.log('resetQuery')
    opts.value.query()
  }

  opts.value.searchFormChange = (newVal) => {
    console.log('searchFormChange', newVal)
    searchForm.value = newVal
  }

  return {
    // 状态
    searchForm,
    dataSet,
    open,
    modalState,
    addQueryForm,
    addRef,

    // 方法
    opts
  }
}
