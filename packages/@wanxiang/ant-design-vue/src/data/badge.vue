<template>
  <Badge v-bind="rawAttrs">
    <slot></slot>
  </Badge>
</template>

<script setup>
import { useAttrs } from 'vue'
import { Badge } from 'ant-design-vue'

const rawAttrs = { ...useAttrs() }

rawAttrs.count = rawAttrs.value
rawAttrs.dot = rawAttrs.isDot
rawAttrs.overflowCount = rawAttrs.max
</script>
