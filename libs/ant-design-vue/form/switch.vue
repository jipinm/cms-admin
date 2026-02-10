<template>
  <ASwitch v-model:checked="myValue" v-bind="rawAttrs">
    <slot></slot>
  </ASwitch>
</template>
<script setup name="Switch">
import { Switch as ASwitch } from 'ant-design-vue'
import { useAttrs } from 'vue'

const props = defineProps({
  modelValue: {}
})

const myValue = defineModel('checked')

const rawAttrs = useAttrs()
</script>
