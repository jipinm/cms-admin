<template>
  <AAutoComplete v-model:value="myValue" @search="rawAttrs.fetchSuggestion" v-bind="rawAttrs">
    <slot>
      <AInputSearch :placeholder="rawAttrs.placeholder" enter-button></AInputSearch>
    </slot>
    <template #option="scope"><slot name="option" v-bind="scope"></slot></template>
  </AAutoComplete>
</template>
<script setup name="AutoComplete">
import { AutoComplete as AAutoComplete, InputSearch as AInputSearch } from 'ant-design-vue'
import { useModel, useAttrs } from 'vue'

const props = defineProps({
  modelValue: {},
  fetchSuggestion: Function
})

// const emits = defineEmits(['updade:value','select'])

const myValue = defineModel()

const rawAttrs = { ...useAttrs() }

rawAttrs.allowClear = rawAttrs.clearable
rawAttrs.popupClassName = rawAttrs.popperClass
</script>
