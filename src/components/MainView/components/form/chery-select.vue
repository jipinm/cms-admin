<template name="select">
  <a-select
    :placeholder="`请输入${props.label}`"
    v-model:value="InputValue"
    allowClear
  >
    <a-select-option
      v-for="item in props.options"
      :key="item.value"
      :value="item.value"
    >{{ item.label }}</a-select-option>
  </a-select>
</template>

<script setup>
const props = defineProps({
  label: {
    type: String,
    default: ''
  },
  options: {
    type: Array,
    default: () => {
      return []
    }
  }
})

const InputValue = defineModel()
</script>
