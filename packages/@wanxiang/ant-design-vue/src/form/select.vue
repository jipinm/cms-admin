<!--
 * @Author: 17355343538
 * @Date: 2025-01-03 11:07:04
 * @LastEditors: 17355343538
 * @LastEditTime: 2025-01-17 16:55:32
 * @FilePath: \keyaccount-web\libs\ant-design-vue\form\select.vue
-->
<template>
  <ASelect
    v-model:value="_myValue"
    allowClear
    v-bind="rawAttrs"
    :show-search="filterable"
    :filterOption="filterOption"
    :getPopupContainer="(triggerNode) => triggerNode.parentNode"
  >
    <template v-for="item in options" :key="item[props.value]">
      <slot :option="item">
        <ASelectOption
          :label="item[props.label]"
          :value="item[props.value]"
          :disabled="item.disabled"
        >
          {{ item[props.label] }}
        </ASelectOption>
      </slot>
    </template>
  </ASelect>
</template>

<script setup name="Select">
import { useAttrs, computed } from 'vue'
import { Select as ASelect, SelectOption as ASelectOption } from 'ant-design-vue'

const _props = defineProps({
  props: {
    default: () => ({
      label: 'label',
      value: 'value',
      desc: 'desc'
    })
  },
  options: {
    type: Array
  },
  filterable: {
    type: Boolean,
    default: true
  }
})

const myValue = defineModel()

const _myValue = computed({
  get() {
    // null 多选时会有一个空的选项
    return myValue.value ?? undefined
  },
  set(v) {
    myValue.value = v
  }
})

const rawAttrs = useAttrs()

const filterOption = (input, option) => {
  return _props.filterable
    ? option[_props.props.label].toLowerCase().indexOf(input.toLowerCase()) >= 0
    : true
}
</script>
