<template>
  <ARadio v-model:checked="myValue" v-bind="rawAttrs">
    <slot></slot>
  </ARadio>
</template>
<script setup name="Radio">
import { Radio as ARadio } from 'ant-design-vue'
import { useAttrs } from 'vue'

const myValue = defineModel('checked')

const rawAttrs = useAttrs()
</script>
