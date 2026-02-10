<template>
  <div class="menu">
        <MenuTable  />
  </div>
</template>
<script setup name="Menu">
  import MenuTable from './components/table'


</script>
<style lang="less" scoped>
  .menu {
    :deep(.ant-tabs-nav) {
      background: #fff;
      padding: 0 16px;
      // border: 1px solid rgb(240, 240, 240);
      // border-bottom: none;
      margin-bottom: 0;
    }
    :deep(.ant-tabs) {
      .ant-tabs-tab {
        font-size: 16px;
      }
    }
  }
</style>
