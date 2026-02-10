<template>
  <SelectOption v-bind="rawAttrs">
    <slot>{{ rawAttrs.label }}</slot>
  </SelectOption>
</template>

<script setup name="Option">
import { useAttrs } from 'vue'
import { SelectOption } from 'ant-design-vue'

const rawAttrs = useAttrs()
</script>
