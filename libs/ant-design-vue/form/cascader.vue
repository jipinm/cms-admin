<template>
  <Cascader v-model:value="myValue" v-bind="rawAttrs">
    <!-- <template #default="scope">
      <slot v-bind="scope"></slot>
    </template> -->
  </Cascader>
</template>
<script setup name="Cascader">
import { Cascader } from 'ant-design-vue'
import { useAttrs } from 'vue'

const myValue = defineModel()

console.log('todo ')

const rawAttrs = { ...useAttrs() }

rawAttrs.allowClear = rawAttrs.clearable
rawAttrs.popupClassName = rawAttrs.popperClass
</script>
