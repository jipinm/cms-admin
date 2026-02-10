<template>
  <AFormItem
    v-bind="rawAttrs"
    class="c-form-item"
    :style="labelWidth ? `--labelWidth:${labelWidth}` : ''"
  >
    <template #label>
      <slot name="label"> </slot>
    </template>
    <slot> </slot>
  </AFormItem>
</template>
<script setup name="FormItem">
import { useAttrs } from 'vue'
import { FormItem as AFormItem } from 'ant-design-vue'

defineProps({
  labelWidth: String
})

const rawAttrs = useAttrs()
</script>
