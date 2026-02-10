<template>
  <ARate v-model:value="myValue" v-bind="rawAttrs">
    <slot></slot>
  </ARate>
</template>
<script setup name="Rate">
import { Rate as ARate } from 'ant-design-vue'
import { useAttrs } from 'vue'

const props = defineProps({
  modelValue: {}
})

const myValue = defineModel()

const rawAttrs = useAttrs()
</script>
