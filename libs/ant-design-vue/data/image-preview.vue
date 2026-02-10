<template>
  <div class="image-preview">
    <template v-for="(row, index) in data" :key="row[alias.url]">
      <div class="image-item" @click="handleItemClick(index)">
        <slot :row="row">
          <a-image :src="row[alias.url]" :width="200" @click.stop />
        </slot>
      </div>
    </template>

    <div style="display: none">
      <a-image-preview-group :preview="{ visible, onVisibleChange: vis => (visible = vis), current }">
        <template v-for="row in data" :key="row[alias.url]">
          <a-image :src="row[alias.url]" />
        </template>
      </a-image-preview-group>
    </div>

  </div>
</template>
<script setup>
import { ref } from 'vue';

defineProps({
  data: Array,
  alias: {
    type: Object,
    default: () => ({ url: 'url' })

  }
})

import Image from './image'
console.log('todo 可能版本不对 存在问题')

const visible = ref(false)
const current = ref(0)

const handleItemClick = (index) => {
  visible.value = true
  current.value = index
}

// const imageRef = ref()
// const handleItemClick = () => {
//   console.log(imageRef.value)
//   imageRef.value?.onClick()
// }
</script>
<style lang="less">
.image-preview-item {
  position: relative;

  .anticon-eye {
    color: black
  }
}
</style>