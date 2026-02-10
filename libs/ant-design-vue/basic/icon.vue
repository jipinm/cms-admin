<template>
  <slot>
    <template v-if="frameIcon">
      <component :is="frameIcon"></component>
    </template>
    <template v-else-if="frontIcon">
      <i :class="`iconfont ${frontIcon}`" :style="iconStyle"></i>
    </template>
    <template v-else-if="name">
      <i style="color: var(--el-color-dander)">{{ getDangerIcon(name) }}</i>
    </template>
  </slot>
</template>
<script setup name="Icon">
import { computed } from 'vue'
// import AIcon from '@ant-design/icons-vue'
import * as AntIcon from '@ant-design/icons-vue'

// import iconCssText from '@/assets/iconfonts/iconfont.css?inline'
// const iconfontList = iconCssText .match(/\.(icon-.+?):before/g)
//   .map((v) => v.replace(/^\./, '').replace(':before', ''))

const iconfontList = []

const props = defineProps({
  name: String,
  size: String,
  color: String
})

const frameIcon = computed(() => {
  const name = props.name
  if (name.startsWith('antd-')) return name

  if (
    (!(name.endsWith('Outlined') || name.endsWith('Filled')) && import.meta.env.DEV) ||
    !AntIcon[name]
  ) {
    console.log('请确认图标是否正确')
  }

  return AntIcon[name]
})

const frontIcon = computed(() => {
  return iconfontList.some((v) => v === props.name) && props.name
})

const iconStyle = computed(() => {
  return `font-size:${props.size};color:${props.color};`
})

const getDangerIcon = (name) => {
  console.error(`unknow icon named ${name}`)
  return name
}
</script>
<style lang="scss" scoped>
:v-deep(.icon) {
  --color: inherit;
  height: 1em;
  width: 1em;
  line-height: 1em;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  position: relative;
  fill: currentColor;
  color: var(--color);
  font-size: inherit;
}
</style>
