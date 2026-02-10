<template>
  <div :class="['bottom-options', isShow ? 'up' : 'down']">
    <slot></slot>
  </div>
</template>

<script setup>
  const props = defineProps({
    isShow: {
      type: Boolean,
      default: false
    }
  })
</script>

<style lang="less" scoped>
.bottom-options {
  position: fixed;
  z-index: 3;
  bottom: 2px;
  right: 0;
  width: 100%;
  height: 64px;
  background: rgba(255, 255, 255, 0.6);
  display: flex;
  border-top: 1px solid #F0F0F0;
  backdrop-filter: blur(3px);
  transition: all 0.3s ease-in-out;
  justify-content: flex-end;
  align-items: center;
  padding-right: 16px;
}
.up {
  bottom: 2px;
  display: flex;
}
.down {
  bottom: -66px;
  display: none;
}
</style>