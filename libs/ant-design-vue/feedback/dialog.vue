<template>
  <ADialog v-model:open="myVisible" v-bind="rawAttrs">
    <slot></slot>
    <template #footer>
      <slot name="footer"></slot>
    </template>
  </ADialog>
</template>

<script setup>
import { Modal as ADialog } from 'ant-design-vue'
// const Dialog = { ...ADialog, name: 'Dialog' }

const myVisible = defineModel()
</script>
