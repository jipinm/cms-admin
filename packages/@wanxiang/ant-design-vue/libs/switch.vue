<template name="switch">
  <a-switch v-model:checked="InputValue" />
</template>

<script setup>
const InputValue = defineModel()
</script>
