/*
 * @Author: YRJ 2295320766@qq.com
 * @Date: 2024-09-11 13:40:18
 * @LastEditors: YRJ
 * @LastEditTime: 2024-12-06 18:10:32
 * @FilePath: \keyaccount_web\src\utils\date.js
 * @Description: 设置日期区间选择快捷选项，需要传入数组对象
 */
import dayjs from 'dayjs'
import { ref } from 'vue'
const format = ref('YYYY-MM-DD')

export const shortcuts = [
  {
    text: '最近3天',
    value: () => {
      return [dayjs().subtract(2, 'day').format(format.value), dayjs().format(format.value)]
    }
  },
  {
    text: '最近7天',
    value: () => {
      return [dayjs().subtract(6, 'day').format(format.value), dayjs().format(format.value)]
    }
  },
  {
    text: '最近30天',
    value: () => {
      return [dayjs().subtract(29, 'day').format(format.value), dayjs().format(format.value)]
    }
  },
  {
    text: '本月',
    value: () => {
      return [
        dayjs().startOf('month').format(format.value),
        dayjs().endOf('month').format(format.value)
      ]
    }
  },
  {
    text: '本年',
    value: () => {
      return [
        dayjs().startOf('year').format(format.value),
        dayjs().endOf('year').format(format.value)
      ]
    }
  },
  {
    text: '今天',
    value: () => {
      return [dayjs().format(format.value), dayjs().format(format.value)]
    }
  }
]
export const dateFormat = (value, format = 'YYYY-MM-DD HH:mm:ss') => {
  if (!value || value === 'Invalid Date') return ''
  return dayjs(new Date(value)).format(format)
}

// 日期转时间戳
export const timestamp = (value) => {
  if (!value || value === 'Invalid Date') return ''
  return dayjs(new Date(value)).valueOf()
}
// 13位时间戳 转换时间
export const timestampToDate = (value, format = 'YYYY-MM-DD HH:mm:ss') => {
  const date = dayjs(parseInt(value))
  return date.format(format)
}
// 秒数转时间
export const secondsToTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
}