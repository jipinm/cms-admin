<template>
  <AMenu v-bind="rawAttrs">
    <template #title><slot name="title"></slot></template>
    <slot></slot>
  </AMenu>
</template>

<script setup name="Menu">
import { useAttrs } from 'vue'
import { Menu as AMenu } from 'ant-design-vue'

const rawAttrs = useAttrs()
</script>
