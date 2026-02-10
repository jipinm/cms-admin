<template>
  <component :is="iconComponent" :style="computedStyle" :twoToneColor="color" />
</template>

<script setup>
  import { computed } from 'vue'

  const props = defineProps({
    iconComponent: {
      type: [Object, String],
      required: true
    },
    color: {
      type: String,
      default: '#1890ff'
    },
    style: {
      type: Object,
      default: () => ({
        fontSize: '18px'
      })
    }
  })

  const computedStyle = computed(() => ({
    ...props.style,
    color: props.color
  }))
</script>
