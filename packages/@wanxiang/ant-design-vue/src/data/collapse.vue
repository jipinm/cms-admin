<template>
  <Collapse v-model:activeKey="myValue" v-bind="rawAttrs">
    <tmeplate #expandIcon>
      <slot name="expandIcon"></slot>
    </tmeplate>
    <slot></slot>
  </Collapse>
</template>

<script setup>
import { useAttrs } from 'vue'
import { Collapse } from 'ant-design-vue'

const myValue = defineModel()

const rawAttrs = { ...useAttrs() }

rawAttrs.dotPosition = rawAttrs.indicatorPosition
</script>
