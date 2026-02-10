<template name="date">
  <a-range-picker
    class="input"
    v-if="picker === 'rangeDate'"
    v-model:value="InputValue"
    :placeholder="['开始时间', '结束时间']"
    separator="到"
    :locale="locale"
    :format="'YYYY/MM/DD'"
  />
  <a-date-picker
    class="input"
    v-if="picker === 'date'"
    v-model:value="InputValue"
    :picker="format"
    :value-format="pickerFormat"
    :locale="locale"
    :format="'YYYY/MM/DD'"
  />
</template>

<script setup>
  import locale from 'ant-design-vue/es/date-picker/locale/zh_CN'
  import { ref } from 'vue'
  const InputValue = defineModel()
  const props = defineProps({
    picker: {
      type: String,
      default: () => {
        return 'rangeDate'
      }
    },
    format: {
      type: String,
      default: () => {
        return 'year'
      }
    }
  })
  const pickerFormat = props.format === 'year' ? ref('YYYY') : ref('YYYY-MM')
</script>
<style scoped>
  @import './form.css';
</style>
