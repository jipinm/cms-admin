<template name="input">
    <a-input
      class = 'input'
      :placeholder="`请输入${props.label}`"
      allowClear
      :layout="vertical"
      v-model:value="InputValue"
      :disabled="props.disabled"
    />
  </template>
  
  <script setup>
  const props = defineProps({
    label: {
      type: String,
      default: ''
    },
    disabled: {
      type: Boolean,
      default: false
    }
  })
  
  const InputValue = defineModel()
  </script>
  
  <style scoped>
  @import './form.css';
  </style>
  