<!--
 * @Date: 2024-03-27 09:55
 * @LastEditTime: 2024-05-07 16:43
 * @FilePath: /core-ui-ele/libs/magic-mirror/form/date-time-picker.vue
 * @Description: 
-->
<template>
  <component
    v-model:value="myValue"
    :is="componentType"
    v-bind="rawAttrs"
    @ok="handleSelect"
  />
</template>

<script setup name="DateTimePicker">
import { computed, useAttrs } from 'vue'
import { DatePicker, RangePicker } from 'ant-design-vue'

const props = defineProps({
  range: Boolean,
})

const componentType = computed(() => {
  return props.range ? RangePicker : DatePicker
})

const myValue = defineModel()

const rawAttrs = useAttrs()

const handleSelect = (value) => {
  myValue.value = value
}
</script>
