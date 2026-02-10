<!--
 * @Author: 17355343538
 * @Date: 2024-12-30 10:46:36
 * @LastEditors: 17355343538
 * @LastEditTime: 2025-01-17 16:56:21
 * @FilePath: \keyaccount-web\libs\ant-design-vue\form\date-picker.vue
-->
<template>
  <span>
    <component
      :is="componentType"
      v-model:value="myValue"
      v-bind="rawAttrs"
      class="w-full"
      :getPopupContainer="(triggerNode) => triggerNode.parentNode"
    ></component>
  </span>
</template>
<script setup name="DatePicker">
import { computed, useAttrs } from 'vue'
import { DatePicker, RangePicker } from 'ant-design-vue'

const props = defineProps({
  // daterange: String
  type: String
})

const myValue = defineModel()

const rawAttrs = computed(() => {
  const raw = useAttrs()
  const o = {}

  try {
    o.placeholder =
      props.type === 'daterange' ? [raw.startPlaceholder, raw.endPlaceholder] : raw.placeholder
  } catch (e) {
    console.error(e)
  }
  return { ...raw, ...o }
})

const componentType = computed(() => {
  return props.type === 'daterange' ? RangePicker : DatePicker
})
</script>
