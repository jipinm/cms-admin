<template name="select">
  <a-select
    :placeholder="`请选择${props.label}`"
    v-model:value="InputValue"
    :mode="mode"
    :disabled="disabled"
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
  },
  mode: {
    type: String,
    default: 'combobox'
  },
  disabled: {
    type: Boolean,
    default: () => {
      return false
    }
  },
})

const InputValue = defineModel()
</script>
