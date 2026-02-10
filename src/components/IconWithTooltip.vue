<template>
  <a-tooltip :title="tooltipText" placement="top">
    <component :is="iconComponent" :style="computedStyle" />
  </a-tooltip>
</template>

<script setup>
  import { computed } from 'vue'

  const props = defineProps({
    iconComponent: {
      type: [Object, String],
      required: true
    },
    tooltipText: {
      type: String,
      default: ''
    },
    color: {
      type: String,
      default: '#4B5563'
    },
    style: {
      type: Object,
      default: () => ({
        fontSize: '16px'
      })
    }
  })

  const computedStyle = computed(() => ({
    ...props.style,
    color: props.color,
    cursor: props.tooltipText ? 'pointer' : 'default'
  }))
</script>
