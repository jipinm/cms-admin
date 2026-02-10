<template>
  <span>
    <component :is="componentType" v-model:value="myValue" v-bind="rawAttrs" class="w-full"></component>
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
  } catch (e) { }
  return { ...raw, ...o }
})

const componentType = computed(() => {
  return props.type === 'daterange' ? RangePicker : DatePicker
})
</script>
