<!-- EllipsisTooltip.vue -->
<script setup>
  import { ref, computed } from 'vue'
  import { Tooltip as ATooltip } from 'ant-design-vue'

  const props = defineProps({
    title: String,
    category: String, // 高亮关键词（新增自定义属性）
    // 其他 antdv Tooltip 的 props...
    open: Boolean, // 受控模式
    trigger: {
      type: String,
      default: 'hover' // 默认触发方式
    }
  })

  const emit = defineEmits(['update:open'])

  const localOpen = ref(false)
  const contentRef = ref()

  // 合并受控与非受控状态
  const mergedOpen = ref(false)

  // 检测内容溢出
  const checkOverflow = (el) => {
    return el.scrollWidth > el.offsetWidth
  }

  const handleMouseEnter = (e) => {
    const el = contentRef.value
    if (el && checkOverflow(el)) {
      mergedOpen.value = true
    }
  }

  const handleMouseLeave = () => {
    mergedOpen.value = false
  }
</script>

<template>
  <a-tooltip v-model:open="mergedOpen" v-bind="$attrs" :trigger="'contextmenu'">
    <template #title>{{ title }}</template>

    <div
      ref="contentRef"
      class="ellipsis-tooltip-content"
      @mouseenter="handleMouseEnter"
      @mouseleave="handleMouseLeave"
      @wheel="handleMouseLeave"
    >
      <!-- 默认插槽支持 -->
      <slot v-if="$slots.default"></slot>
    </div>
  </a-tooltip>
</template>

<style>
  .ellipsis-tooltip-content {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    > * {
      display: inline;
    }
  }
</style>
