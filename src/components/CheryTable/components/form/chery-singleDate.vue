<template name="singleDate">
  <a-date-picker class="input" v-model:value="InputValue" type="date" :locale="locale" />
</template>

<script setup>
  import locale from 'ant-design-vue/es/date-picker/locale/zh_CN'

  const InputValue = defineModel()
  console.log('InputValue', InputValue)
</script>
<style scoped>
@import './form.css';
</style>
