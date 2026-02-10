<template>
  <ACheckboxGroup v-model:value="myValue" v-bind="rawAttrs">
    <template v-for="option in options">
      <slot :option="option" name="option">
        <ACheckbox :value="option[props.value]" :disabled="option.disabled">{{
          option[props.label]
        }}</ACheckbox>
      </slot>
    </template>
  </ACheckboxGroup>
</template>

<script setup name="CheckboxGroup">
import { useModel, useAttrs, computed } from 'vue'
import { CheckboxGroup as ACheckboxGroup, Checkbox as ACheckbox } from 'ant-design-vue'

const _props = defineProps({
  modelValue: {},
  options: Array,
  props: {
    default: () => ({
      label: 'label',
      value: 'value'
    })
  }
})

const myValue = defineModel()

const rawAttrs = { ...useAttrs() }

rawAttrs.allowClear = rawAttrs.clearable
rawAttrs.popupClassName = rawAttrs.popperClass
</script>
