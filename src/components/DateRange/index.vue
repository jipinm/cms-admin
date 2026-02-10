<template>
    <a-range-picker
      v-model:value="val"
      :disabled-date="disabledDate"
      @change="onChange"
      @openChange="onOpenChange"
      @calendarChange="onCalendarChange"
    />
  </template>
  <script setup>
    import { ref } from 'vue'
    const dates = ref()
    const val = defineModel('value')
    const hackValue = ref()
    const disabledDate = (current) => {
      if (!dates.value || dates.value.length === 0) {
        return false
      }
      const tooLate = dates.value[0] && current.diff(dates.value[0], 'days') > 365
      const tooEarly = dates.value[1] && dates.value[1].diff(current, 'days') > 365
      return tooEarly || tooLate
    }
    const onOpenChange = (open) => {
      if (open) {
        dates.value = []
        val.value = [] // 清除选中的日期范围
        hackValue.value = undefined // 或者设置为空数组 []，取决于你的需求
      } else {
        hackValue.value = undefined
      }
    }
    // const onChange = (val) => {
    //   val.value = val
    // }
    const onCalendarChange = (val) => {
      dates.value = val
    }
  </script>
  