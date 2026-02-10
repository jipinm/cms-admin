<template>
  <Avatar v-bind="rawAttrs">
    <slot></slot>
  </Avatar>
</template>

<script setup>
import { useAttrs } from 'vue'
import { Avatar } from 'ant-design-vue'

const rawAttrs = { ...useAttrs() }

rawAttrs.srcset = rawAttrs.srcSet
</script>
