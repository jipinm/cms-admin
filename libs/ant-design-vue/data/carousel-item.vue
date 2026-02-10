<template>
  <div class="carousel-item" v-bind="rawAttrs">
    <slot></slot>
  </div>
</template>

<script setup>
import { useAttrs } from 'vue'

const rawAttrs = { ...useAttrs() }
</script>
