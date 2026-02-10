<template>
  <CollapsePanel v-bind="rawAttrs">
    <tmeplate #expandIcon><slot name="expandIcon"></slot></tmeplate>
    <slot></slot>
  </CollapsePanel>
</template>

<script setup>
import { useAttrs } from 'vue'
import { CollapsePanel } from 'ant-design-vue'

const rawAttrs = { ...useAttrs() }

rawAttrs.key = rawAttrs.name
rawAttrs.header = rawAttrs.title
rawAttrs.collapsible = rawAttrs.disabled ? 'disabled' : 'header'
</script>
