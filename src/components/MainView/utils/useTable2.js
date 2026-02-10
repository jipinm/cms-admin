import useTableOperations from './useTableOperations'

// 此模块是对useTableOperations的二次封装，对需要改动的函数进行重写
export default function useTable2(apis) {
  const useInstance = useTableOperations(apis)

  const {
    open,
    addQueryForm,
    addRef,
    modalState,

    opts
  } = useInstance

  //   需要完善的逻辑：
  // 1. 关闭modal时，清空字段值和重置校验
  // 2. 打开编辑和查看时，回显record
  opts.value.toClose = () => {
    addQueryForm.value = {}
    console.log('new close')
    addRef.value.resetForm()
    open.value = false
  }

  opts.value.openShow = (record) => {
    console.log('record show', record)
    modalState.value = '001'
    addQueryForm.value.code = record.brandCode
    addQueryForm.value.name = record.brand
    open.value = true
  }

  opts.value.openEdit = (record) => {
    console.log('record edit', record)
    modalState.value = '010'
    addQueryForm.value.code = record.brandCode
    addQueryForm.value.name = record.brand
    open.value = true
  }

  return {
    ...useInstance,

    opts: useInstance.opts
  }
}
