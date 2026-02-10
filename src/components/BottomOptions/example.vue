<template>
  <a-row>
    <a-button type="primary" @click="isShow = !isShow">开关</a-button>
    <BottomOptions :isShow="isShow">
      <a-space>
        <a-button type="primary">1</a-button>
        <a-button type="primary">2</a-button>
        <a-button type="primary">3</a-button>
      </a-space>
    </BottomOptions>
  </a-row>
</template>

<script setup>
  import BottomOptions from './index.vue'

  const isShow = ref(false)
</script>