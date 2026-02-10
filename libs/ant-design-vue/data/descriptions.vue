<template>
  <Descriptions v-bind="rawAttrs">
    <slot> </slot>

    <template #extra
      ><slot name="extra">{{ rawAttrs.extra }}</slot></template
    >
    <template #title><slot name="title"></slot></template>
  </Descriptions>
</template>

<script setup name="Descriptions">
import { useAttrs } from 'vue'

import { Descriptions } from 'ant-design-vue'

const rawAttrs = { ...useAttrs() }
rawAttrs.bordered = rawAttrs.border
</script>
