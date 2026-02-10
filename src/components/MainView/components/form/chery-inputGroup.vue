<template name="inputGroup">
  <a-input-group compact style="width: 100%; display: flex;">
    <a-select class="inputTxt" v-model:value="SelectValue" :disabled="props.disabled" placeholder="请选择" @change="$emit('change', $event)">
      <a-select-option
        v-for="item in props.options"
        :key="item.value"
        :value="item.value"
       >{{ item.label }}
      </a-select-option>
    </a-select>
    <!-- :style="{ width: !props.disabled ? '50%' : '75%' }"  -->
    <a-input v-model:value="values" :disabled="true"  />
    <a-button class="inputChange" v-if="!props.disabled" @click="toSelectManager" :disabled="!SelectValue && !props.disabled">选择</a-button>  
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
  values: {
    type: String,
    default: () => {
      return []
    }
  }
})
const values = inject('values')
const toSelectManager = inject('toSelectManager')

const SelectValue = defineModel()
</script>

<style>
  @import './form.css';
  .inputChange {
    padding: 0 8px;
  }
  .inputTxt .ant-select-selector{
    padding: 0 8px!important;
  }
</style>
