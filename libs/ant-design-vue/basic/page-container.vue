<template>
  <div class="page-container">
    <div class="page-container__content">
      <slot></slot>
    </div>
  </div>
</template>

<style lang="scss" scoped>
:v-deep(.page-container) {
  padding: 16px;
  box-sizing: border-box;
  .page-container__content {
    padding: 16px;
    background: var(--next-bg-menuBar);
    border-radius: 8px;
  }
}
</style>
