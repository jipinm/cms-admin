<template>
  <span class="text">
    <slot>
      {{ modelValue || text }}
    </slot>
  </span>
</template>
<script setup name="Text">
const props = defineProps({
  modelValue: {},
  text: {}
})
</script>

<style lang="scss" scoped></style>
