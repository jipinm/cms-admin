<!--
 * @Author: slc 
 * @Date: 2024-12-10 08:56:44
 * @LastEditors: slc
 * @LastEditTime: 2024-12-13 09:53:27
 * @FilePath: \keyaccount-web\libs\ant-design-vue\form\form.vue
-->
<template>
  <AFrom
    v-bind="rawAttrs"
    class="form"
    ref="formRef"
    :layout="layout"
    :style="labelWidth ? `--labelWidth:${labelWidth}` : ''"
  >
    <slot> </slot
  ></AFrom>
</template>
<script setup name="Form">
import { ref, useAttrs } from 'vue'
import { Form as AFrom } from 'ant-design-vue'

defineProps({
  labelWidth: String,
  layout: String
})

const rawAttrs = useAttrs()

const formRef = ref()

const proxy =
  (fn) =>
  (...args) => {
    return formRef.value[fn](...args)
  }

defineExpose({
  validate: proxy('validate'),
  validateField: proxy('validateField'),
  resetFields: proxy('resetFields'),
  clearValidate: proxy('clearValidate')
})
</script>
