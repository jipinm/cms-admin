<template name="radio">
  <a-radio-group
    v-model:value="InputValue"
    :placeholder="`请输入${props.label}`"
    :disabled="disabled"
    @change="change"
  >
    <a-radio
      v-for="(option, index) in props.options"
      :value="option.value"
    >
      {{ option.label }}
    </a-radio>
  </a-radio-group>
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
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['change'])
const change = (e) => {
  emit('change', e)
}

const InputValue = defineModel()
</script>
