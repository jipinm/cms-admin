<template>
  <AInputNumber
    v-bind="rawAttrs"
    v-model:value="myValue"
    :min="min"
    :max="max"
    :step="step"
    :stepStrictly="stepStrictly"
    class="w-full"
  />
</template>
<script setup name="InputNumber">
import { useAttrs } from 'vue'
import { InputNumber as AInputNumber } from 'ant-design-vue'

const props = defineProps({
  min: {
    type: Number,
    default: 0
  },
  max: {
    type: Number
  },
  step: {
    type: Number,
    default: 1
  },
  stepStrictly: {
    type: Number,
    default: 1
  }
})

const myValue = defineModel()

const rawAttrs = useAttrs()
</script>

<style lang="scss">
.el-input-number {
  width: 100%;

  .el-input__inner {
    text-align: left !important;
  }
}
</style>
