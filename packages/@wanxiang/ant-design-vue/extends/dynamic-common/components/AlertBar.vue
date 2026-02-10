<template>
  <a-alert
    type="info"
    style="background-color: rgba(8, 18, 37, 0.04); border-color: #f0f0f0; border-radius: 2px"
  >
    <template #message>
      <a-row align="middle">
        <a-col flex="auto">
          <span class="alert-message"><slot></slot></span>
        </a-col>
        <a-col flex="none" style="height: 22px;">
          <a-button @click="$emit('clear')" type="link" size="small" v-if="showButton"> 取消选择 </a-button>
        </a-col>
      </a-row>
    </template>
  </a-alert>
</template>
<script setup>
defineProps({
  showButton: {
    type: Boolean,
    default: true
  }
})
</script>
<style lang="scss" scoped>
  .alert-message {
    color: #081225a6;
  }
</style>
