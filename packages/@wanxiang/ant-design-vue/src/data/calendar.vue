<template>
  <Calendar v-model:value="myValue" v-bind="rawAttrs">
    <template #deteCellRender="scope">
      <slot name="date-cell" v-bind="scope"></slot>
    </template>>
  </Calendar>
</template>

<script setup>
import { useAttrs } from 'vue'
import { Calendar } from 'ant-design-vue'

const myValue = defineModel()

const rawAttrs = { ...useAttrs() }

rawAttrs.validRange = rawAttrs.range
</script>
