<!-- <template name="singleDate">
  <a-date-picker class="input" v-model:value="InputValue" type="date" :locale="locale" />
</template>

<script setup>
  import locale from 'ant-design-vue/es/date-picker/locale/zh_CN'

  console.log('locale', locale)

  const InputValue = defineModel()
  console.log('InputValue', InputValue)
</script>
<style scoped>
@import './form.css';
</style> -->
<template name="singleDate">
  <a-date-picker class="input" v-model:value="formattedInputValue" type="date" :locale="locale" />
</template>

<script setup>
import { ref, computed } from 'vue';
import locale from 'ant-design-vue/es/date-picker/locale/zh_CN';

const InputValue = ref(null);

// 定义一个计算属性来格式化 InputValue
const formattedInputValue = computed({
  get() {
    // 当 InputValue 是 null, '', 或 undefined 时返回空
    return InputValue.value || '';
  },
  set(value) {
    // 你可以在这里添加更多的逻辑来处理设置的值
    InputValue.value = value || '';
  }
});

console.log('locale', locale);
console.log('InputValue', InputValue);
</script>

<style scoped>
@import './form.css';
</style>