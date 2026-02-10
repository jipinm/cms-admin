<template>
  <Carousel v-bind="rawAttrs">
    <tmeplate #title><slot name="header"></slot></tmeplate>
    <!-- <tmeplate #footer><slot name="footer"></slot></tmeplate> -->
    <slot></slot>
  </Carousel>
</template>

<script setup>
import { useAttrs } from 'vue'
import { Carousel } from 'ant-design-vue'

const rawAttrs = { ...useAttrs() }

rawAttrs.dotPosition = rawAttrs.indicatorPosition
</script>
