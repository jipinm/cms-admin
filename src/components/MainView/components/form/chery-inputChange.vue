<template name="inputChange">
  <a-input-group compact style="width: 100%; display: flex;">
    <!-- :style="{ width: !props.disabled ? '75%' : '100%' }" -->
    <a-input v-model:value="InputValue" disabled="disabled"  />
    <a-button class="inputChange" v-if="!props.disabled" :disabled="props.disabled" @click="$emit('change', $event)" style="">选择</a-button>  
  </a-input-group>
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
  },
  options: {
    type: Array,
    default: () => {
      return []
    }
  },
})
const InputValue = defineModel()
</script>

<style scoped>
  @import './form.css';
  .inputChange {
    padding: 0 8px;
  }
</style>
