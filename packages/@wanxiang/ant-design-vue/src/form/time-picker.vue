<template>
  <ATimePicker v-model:value="myValue" v-bind="rawAttrs">
    <slot></slot>
  </ATimePicker>
</template>
<script setup name="TimePicker">
import { TimePicker as ATimePicker } from 'ant-design-vue'
import { useAttrs } from 'vue'

const myValue = defineModel()

const rawAttrs = useAttrs()
</script>
