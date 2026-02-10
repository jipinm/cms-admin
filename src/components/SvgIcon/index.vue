<template>
  <component v-if="props.name && props.name.indexOf('ant-') > -1" :is="props.name" />
  <IconFont v-else-if="props.name && props.name.indexOf('icon-') > -1" :type="props.name" />
  <!-- <IconFont type="icon-XSDDGL" /> -->
</template>
<script setup name="SvgIcon">
  import { IconFont } from '@/utils/icon'

  const props = defineProps({
    // 图标名称
    name: {
      type: String,
      default: ''
    },
    // 图标大小
    size: {
      type: String,
      default: ''
    },
    // 图标颜色
    color: {}
  })
</script>
