import useTable from '@/components/MainView/utils/useTableBasic'
import {message} from 'ant-design-vue'
// 引入重置密码接口
import { resetAccountPassword,userChangeStatus} from '@/api/system/platform.js'
export default function sysUseTable(apis, [], [], searchFiedls) {
  const useInstance = useTable(apis, [], [], searchFiedls)
  const {
    modalState,
    addQueryForm,
    dataSet,
    searchForm,
    open,
  } = useInstance
  useInstance.opts.value.whatTitle = () => {
    if (modalState.value === 'add') return '新增'
    if (modalState.value === 'edit') return '编辑'
    if (modalState.value === 'show') return '查看'
    if (modalState.value === 'viewLog') return '查看日志'
  }
  // useInstance.opts.value.viewLog = (record) => {
  //   // console.log('record edit', record)
  //   modalState.value = 'viewLog'
  //   open.value = true
  //   queryLoginLogList()
  // }
  useInstance.opts.value.resetPassword = (val) => {
    console.log(val);

    let arr = []
    if (val.length > 1) {
      val.forEach((ele) => {
        const userId = dataSet.value.find((item) => item.key == ele).id
        arr.push(userId)
      })
    }else {
      arr.push(val.id)
    }
    console.log(arr);

    // // 开始调用重置密码接口
    resetAccountPassword({userIds:arr}).then(res=>{
      console.log('res', res)
      if(res.code == 0){
        message.success('重置密码成功')
      }
    })
  }

  useInstance.opts.value.unlock = val=>{
    console.log(val);
    const arr = [...val]
    const arrIds = []
    arr.forEach((ele) => {
      const userId = dataSet.value.find((item) => item.key == ele).id
      arrIds.push(userId)
    })
    if(arrIds.length<1) return message.error('请选择要启用的用户')
      userChangeStatus({userIds:arrIds,status: 1}).then(res=>{
      message.success('启用成功')
      useInstance.opts.value.getFetchLits()

    })
  }
  useInstance.opts.value.lock = val=>{
    console.log(val);
    const arr = [...val]
    const arrIds = []
    arr.forEach((ele) => {
      const userId = dataSet.value.find((item) => item.key == ele).id
      arrIds.push(userId)
    })
    if(arrIds.length<1) return message.error('请选择要禁用的用户')
      userChangeStatus({userIds:arrIds,status: 0}).then(res=>{

      message.success('禁用成功')
      useInstance.opts.value.getFetchLits()
    })
  }

  useInstance.opts.value.resetQuery=()=>{
    // addQueryForm.value = {}
    console.log(addQueryForm);
    searchForm.value = {}
    useInstance.opts.value.query()
    useInstance.tableRef.value.clearSelect()

  }
  return {
    ...useInstance
  }
}
