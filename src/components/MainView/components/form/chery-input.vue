<template name="cheryInput">
  <!-- 输入框 -->
  <a-input
    v-if="props.type=== 'input'"
    class = 'input'
    :placeholder="arrts.placeholder?arrts.placeholder:`请输入${props.label}`"
    v-model:value="InputValue"
  />


  <!-- 单日时间选择 -->
  <a-date-picker
    v-if="props.type==='date'"
    class="input"
    v-model:value="InputValue"
    :picker="format"
    :placeholder="arrts.placeholder?arrts.placeholder:`请输入${props.label}`"
    :value-format="pickerFormat"
  />


  <!-- 时间范围选择 -->
  <a-range-picker
    v-if="props.type==='rangeDate'"
    class="input"
    v-model:value="InputValue"
    :placeholder="['开始时间', '结束时间']"
    separator="到"
  />


  <!-- 切换按钮 -->
  <a-switch v-model:checked="InputValue" v-if="props.type==='switch'"/>



  <a-select
    v-if="props.type==='select'"
    :placeholder="arrts.placeholder?arrts.placeholder:`请输入${props.label}`"
    v-model:value="InputValue"
    allowClear
  >
    <a-select-option
      v-for="item in props.options"
      :key="item.value"
      :value="item.value"
    >{{ item.label }}</a-select-option>
  </a-select>

  <!-- 联级选择器 -->
  <a-cascader
    v-if="props.type==='cascader'"
    multiple
    v-model:value="InputValue"
    :options="props.options"
    placeholder="请选择"
    @change="onChange"
  >
    <template #tagRender="data">
      <a-tag :key="data.value">{{ data.label }}</a-tag>
    </template>
  </a-cascader>
</template>

<script setup>
import {ref,computed,useAttrs} from 'vue'

const props = defineProps({
  type: {
    type: String,
    default: 'input'
  },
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
  format: {
    type:String,
    default: () => {
      return 'year'
    }
  }
})
const arrts = useAttrs()
const pickerFormat = props.format === 'year'?ref('YYYY'):ref('YYYY-MM')

const InputValue = defineModel('')

const onChange = (val) => {
  if (val.length != 0) {
    props.options.forEach((item) => {
      if(item.value!==val[0][0]) {
        item.disabled = true
      }
    })
  }else {
    props.options.forEach((item) => {
        item.disabled = false
    })
  }

  // const newList = val.flat(Infinity);
  // const selectedList = splitArray(newList, 2);
  // const selectedLeve0Index = newList.length > 0 ? newList[0] : "";
  // setDisabled(selectedLeve0Index, selectedList);
};


const setDisabled = (selectedLeve0Index, selectedList) => {
  let leve2 = selectedList.map((item) => {
    return item[1];
  });
  props.options.value.forEach((item) => {
    item.disabled = false;
    if (!isEmpty(selectedLeve0Index)) {
      if (item.code !== selectedLeve0Index) {
        item.disabled = true;
      }
      if (item.code == selectedLeve0Index) {
        item.subList.forEach((sitem) => {
          sitem.disabled =
            selectedList.length >= 3 && !leve2.includes(sitem.code)
              ? true
              : false;
        });
      }
    }
  });
};

const splitArray = (arr, len) => {
  let arrLen = arr.length;
  let result = [];
  for (let i = 0; i < arrLen; i += len) {
    result.push(arr.slice(i, i + len));
  }
  return result;
}

</script>

<style scoped>
@import './form.css';
</style>
