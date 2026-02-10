<template>
  <ASlider v-model:value="myValue" v-bind="rawAttrs">
    <slot></slot>
  </ASlider>
</template>
<script setup name="Slider">
import { Slider as ASlider } from 'ant-design-vue'
import { useAttrs } from 'vue'

const myValue = defineModel()

const rawAttrs = useAttrs()
</script>
