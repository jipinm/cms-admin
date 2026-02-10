<template>
  <ATransfer v-model:selected-keys="myValue" v-bind="rawAttrs"> </ATransfer>
</template>
<script setup name="Transfer">
import { Transfer as ATransfer } from 'ant-design-vue'
import { useAttrs } from 'vue'

const myValue = defineModel()

const rawAttrs = useAttrs()
</script>
