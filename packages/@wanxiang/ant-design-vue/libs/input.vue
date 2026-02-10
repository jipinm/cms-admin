<template name="cheryInput">


  <!-- 输入框 -->
  <a-input
    v-if="props.type=== 'input'"
    class = 'input'
    :placeholder="`请输入${props.label}`"
    v-model:value="InputValue"
  />


  <!-- 单日时间选择 -->
  <a-date-picker
    v-if="props.type==='date'"
    class="input"
    v-model:value="InputValue"
    :picker="format"
    :value-format="pickerFormat"
    :locale="locale"
  />


  <!-- 时间范围选择 -->
  <a-range-picker
    v-if="props.type==='rangeDate'"
    class="input"
    v-model:value="InputValue"
    :placeholder="['开始时间', '结束时间']"
    separator="到"
  />


  <!-- 切换按钮 -->
  <a-switch v-model:checked="InputValue" v-if="props.type==='switch'"/>


  <!-- 选择器 -->
  <a-select
    v-if="props.type==='select'"
    :placeholder="`请选择${props.label}`"
    v-model:value="InputValue"
    allowClear
  >
    <a-select-option
      v-for="item in props.options"
      :key="item.value"
      :value="item.value"
    >{{ item.label }}</a-select-option>
  </a-select>

</template>

<script setup>
import {ref} from 'vue'
import locale from 'ant-design-vue/es/date-picker/locale/zh_CN' 
const props = defineProps({
  type: {
    type: String,
    default: 'input'
  },
  label: {
    type: String,
    default: ''
  },
  options: {
    type: Array,
    default: () => {
      return []
    }
  },
  format: {
    type:String,
    default: () => {
      return 'year'
    }
  }
})

// console.log('===============', props)
const pickerFormat = props.format === 'year'?ref('YYYY'):ref('YYYY-MM')
if (props.type==="date"){
  // console.log("date props format", props.format)
}
const InputValue = defineModel()
// const aa = ref([]);
</script>

<style scoped>
@import './form.css';
</style>
