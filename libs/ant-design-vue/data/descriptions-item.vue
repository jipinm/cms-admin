<template>
  <DescriptionsItem v-bind="rawAttrs">
    <template #label><slot name="label"></slot></template>
    <slot> </slot>
  </DescriptionsItem>
</template>

<script setup name="DescriptionsItem">
import { useAttrs } from 'vue'

import { DescriptionsItem } from 'ant-design-vue'

const rawAttrs = { ...useAttrs() }

rawAttrs.labelStyle = { ...rawAttrs.labelStyle, minWidth: rawAttrs.minWidth }

if (import.meta.env.MODE === 'development') {
  if (rawAttrs.rowspan) {
    console.warn('rowspan is not supported in ant-design-vue')
  }
}
</script>
