<template>
  <Checkbox v-model:checked="myChecked" v-bind="rawAttrs">
    <slot></slot>
  </Checkbox>
</template>
<script setup name="Checkbox">
import { useAttrs, defineModel } from 'vue'
import { Checkbox } from 'ant-design-vue'

const myChecked = defineModel('checked')

const rawAttrs = useAttrs()
</script>
