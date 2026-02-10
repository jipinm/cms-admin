import { getColumnText } from '../../../src/utils'
import _ from 'lodash'
import { worker1Str } from './workers/searchWorker'
import { worker2Str } from './workers/searchWorker2'
// 创建 Worker
const searchWorker = new Worker(`data:application/javascript, ${worker1Str}`)
const searchWorker2 = new Worker(`data:application/javascript, ${worker2Str}`)

const filter1 = (data, querys, thisQuery, setLoading, customeTextKeys, textData, worker) => {
  // customeTextKeys用于筛选排除querys
  return new Promise((resolve, reject) => {
    data = JSON.parse(JSON.stringify(data))
    querys = JSON.parse(JSON.stringify(querys))
    worker.postMessage({ data, querys, customeTextKeys, textData })
    worker.onmessage = function (e) {
      setLoading(false)
      thisQuery?.afterQuery?.()
      resolve(e.data)
    }
    worker.onerror = (e) => {
      setLoading(false)
      console.error(e)
      reject(e)
    }
  })
}

const getDataText = (customeTextKeys, querys, filterData) => {
  return new Promise((resolve, reject) => {
    const dataText = filterData.map((record) => {
      return customeTextKeys.reduce((pre, cur) => {
        pre[cur] = getColumnText(record, querys[cur].column)
        return pre
      }, {})
    })
    resolve(dataText)
  })
}

export default function (data, querys, thisQuery, filterLoading) {
  const setLoading = (val) => {
    thisQuery.setLoading(val)
    filterLoading.value = val
  }
  // 筛选算法放在webWorker运行，运行开始前，将所有query设置loading为true，筛选运行结束后，所有loading为false
  return new Promise((resolve, reject) => {
    setLoading(true)
    try {
      // 对于自定义组件且filter.type为text的，需要预先算好所有的text，再发到worker中运行
      // 时间线：
      // 主进程：计算text         ->           发送到worker
      // worker：筛选无需闭包计算text的字段        ->        筛选计算完text的字段
      // 两种情况：一，无闭包计算时只进行一次通信，二有闭包计算时进行两次通信
      const customeTextKeys = Object.keys(querys).filter((key) => {
        // 几种情况不需要计算：1. 非自定义组件，2. 非text类型，3. query.value为空
        const query = querys[key]
        const column = query?.column
        if (!query || !column) return false
        if (!(column.isCustome === true) || column.filter?.type !== 'text') return false
        if (['', undefined, null].includes(query.value)) return false
        return true
      })
      if (customeTextKeys.length > 0) {
        // 有闭包计算的情况
        filter1(data, querys, undefined, () => {}, customeTextKeys, [], searchWorker)
          .then((filterData) => {
            // 先筛选filter1结束后再进行text计算，否则record位置对不上
            getDataText(customeTextKeys, querys, filterData)
              .then((textData) => {
                filter1(
                  filterData,
                  querys,
                  thisQuery,
                  setLoading,
                  customeTextKeys,
                  textData,
                  searchWorker2
                )
                  .then((res) => resolve(res))
                  .catch((e) => reject(e))
              })
              .catch((e) => reject(e))
          })
          .catch((e) => reject(e))
      } else {
        setTimeout(() => {
          filter1(data, querys, thisQuery, setLoading, [], [], searchWorker)
            .then((res) => resolve(res))
            .catch((e) => reject(e))
        })
      }
    } catch (e) {
      setLoading(false)
      reject(e)
    }
  })
}
