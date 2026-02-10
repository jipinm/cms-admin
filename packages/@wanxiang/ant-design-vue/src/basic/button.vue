<template>
  <AButton :size="props.size" v-bind="rawAttrs" class="button">
    <Icon :name="icon" v-if="icon"></Icon>
    <slot>{{ content }}</slot>
  </AButton>
</template>
<script setup name="Button">
import { useAttrs, h, computed } from 'vue'
import { Button as AButton } from 'ant-design-vue'

// ghost -> plain

import Icon from './icon.vue'

const props = defineProps({
  icon: String,
  text: Boolean,
  content: String,
  link: {
    type: Boolean,
    default: false
  },
  circle: {
    type: Boolean,
    default: false
  },
  round: {
    type: Boolean,
    default: false
  },
  size: {
    type: String
  }
})
const rawAttrs = { ...useAttrs() }

rawAttrs.onClick = null

rawAttrs.ghost = rawAttrs.plain

rawAttrs.type = props.link ? 'link' : rawAttrs.type

if (['danger'].includes(rawAttrs.type)) {
  rawAttrs.type = 'text'
  rawAttrs[rawAttrs.type] = true
}

if (props.circle) {
  rawAttrs.shape = 'circle'
}
if (props.round) {
  rawAttrs.shape = 'round'
}
</script>

<style lang="scss">
.button {
  .anticon {
    vertical-align: baseline;
    font-size: 12px;
    + * {
      margin-left: 3px;
    }
  }
  // :not(&:first-of-type) {
  //   margin-left: 12px;
  // }
}
</style>
