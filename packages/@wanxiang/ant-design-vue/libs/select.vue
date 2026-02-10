<template name="select">
  <a-select
    :placeholder="`请选择${props.label}`"
    v-model:value="InputValue"
    :allowClear="allowClear ? true : undefined"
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
  allowClear: {
    type: Boolean,
    default: true
  }
})

const InputValue = defineModel()
</script>
