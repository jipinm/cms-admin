<template name="date" >
  <a-range-picker
    class="input"
    v-if="picker==='rangeDate'"
    v-model:value="InputValue"
    :placeholder="['开始时间', '结束时间']"
    separator="到"
    :locale="locale"
  />
  <a-date-picker
    class="input"
    v-if="picker==='date'"
    v-model:value="InputValue"
    picker="year"
    format="YYYY"
  />
</template>

<script setup>
  import locale from 'ant-design-vue/es/date-picker/locale/zh_CN'
  const InputValue = defineModel()
  const prpos=defineProps({
    picker: {
      type:String,
      default: ()=> {
        return 'rangeDate'
      }
    }
  })
</script>
<style scoped>
@import './form.css';
</style>
