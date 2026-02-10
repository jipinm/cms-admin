<template>
  <ATooltip :effect="effect" :content="content" :placement="placement">
    <slot></slot>
    <template #content><slot name="content"></slot></template>
  </ATooltip>
</template>

<script setup name="Tooltip">
import { Tooltip as ATooltip } from 'ant-design-vue'

const props = defineProps({
  content: String,
  effect: {
    type: String,
    default: 'dark'
  },
  placement: {
    type: String,
    default: 'top-start'
  }
})
</script>
