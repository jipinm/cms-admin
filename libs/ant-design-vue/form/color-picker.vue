<template>
  <Input v-model="myValue" v-bind="rawAttrs" type="color"></Input>
</template>
<script setup name="ColorPicker">
import { Input } from 'ant-design-vue'
import { useAttrs } from 'vue'

const myValue = defineModel()

const rawAttrs = useAttrs()
</script>
