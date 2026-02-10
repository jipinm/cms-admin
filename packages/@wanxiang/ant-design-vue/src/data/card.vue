<template>
  <Card v-bind="rawAttrs">
    <template #title> <slot name="header"></slot> </template>
    <template #extra> <slot name="extra"></slot> </template>
    <slot></slot>
  </Card>
</template>

<script setup>
import { useAttrs } from 'vue'
import { Card } from 'ant-design-vue'

const rawAttrs = { ...useAttrs() }

rawAttrs.title = rawAttrs.header
rawAttrs.title
</script>
