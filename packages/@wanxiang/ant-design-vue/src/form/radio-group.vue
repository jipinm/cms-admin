<template>
  <ARadioGroup v-model:value="myValue" v-bind="rawAttrs">
    <slot></slot>
    <template v-for="option in options">
      <slot :option="option" name="option">
        <component :is="childType" :value="option[props.value]" :disabled="option.disabled">
          {{ option[props.label] }}
        </component>
      </slot>
    </template>
  </ARadioGroup>
</template>

<script setup name="RadioGroup">
import { useAttrs, computed } from 'vue'
import {
  RadioGroup as ARadioGroup,
  Radio as ARadio,
  RadioButton as ARadioButton
} from 'ant-design-vue'

const _props = defineProps({
  type: {
    type: String,
    default: 'default',
    validator: (str) => ['default', 'button'].includes(str)
  },
  options: Array,
  props: {
    default: () => ({
      label: 'label',
      value: 'value',
      desc: 'desc'
    })
  }
})

const myValue = defineModel()

const rawAttrs = useAttrs()

const childType = computed(() => {
  return _props.type === 'button' ? ARadioButton : ARadio
})
</script>
