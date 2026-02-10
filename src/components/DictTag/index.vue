<template>
  <span>
    <template v-for="(item, index) in props.options">
      <template v-if="values.includes(String(item.value ?? item))">
        <span v-if="item.noStyle ? true : props.noStyle" :key="index" :class="item?.tagClass">{{
          item.label || item
        }}</span>
        <a-tag v-else :key="index * 2" v-bind="typeof item === 'object' ? item : {}">{{
          item.label || item
        }}</a-tag>
      </template>
    </template>
  </span>
</template>
<script setup name="dict-tag">
  import { computed } from 'vue'
  const props = defineProps({
    // 数据
    options: {
      type: Array,
      default: null
    },
    // 数据
    noStyle: {
      type: Boolean,
      default: false
    },
    // 当前的值
    value: [Number, String, Array]
  })
  const values = computed(() => {
    if (props.value !== null && props.value !== undefined) {
      return Array.isArray(props.value)
        ? props.value.map((val) => String(val))
        : [String(props.value)]
    } else {
      return []
    }
  })
</script>

<style scoped>
  /* .ant-tag + .ant-tag {
    margin-left: 10px;
  } */
</style>
