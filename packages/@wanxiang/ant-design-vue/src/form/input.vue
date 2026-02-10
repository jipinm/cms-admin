<template>
  <component :is="componentName" allowClear v-bind="rawAttrs" v-model:value="myValue">
    <template #prefix v-if="$slots.prefix || rawAttrs.prefix">
      <slot name="prefix"> {{ rawAttrs.prefix }}</slot>
    </template>
    <template #suffix v-if="$slots.suffix || rawAttrs.suffix">
      <slot name="suffix">{{ rawAttrs.suffix }}</slot>
    </template>
    <template #addonBefore v-if="$slots.prepend || rawAttrs.prepend">
      <slot name="prepend"> {{ rawAttrs.prepend }}</slot>
    </template>
    <template #addonAfter v-if="$slots.append || rawAttrs.append">
      <slot name="append"> {{ rawAttrs.append }}</slot>
    </template>
  </component>
</template>

<script setup name="Input">
import { useAttrs, computed } from 'vue'
import { Input as AInput, Textarea as ATextarea } from 'ant-design-vue'

const myValue = defineModel()

const rawAttrs = useAttrs()

const componentName = computed(() => {
  return rawAttrs.type === 'textarea' ? ATextarea : AInput
})
</script>
