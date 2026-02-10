<template>
  <div class="dynamic-table__header__menu-right">
    <template v-for="(menu, index) in menus" :key="index">
      <!-- 自定义按钮，需要传的参数是选中的所有数据的key，所有选中的key是需要前端维护的，但是选中数据不一定 -->
      <component
        :is="menu.component"
        v-bind="menu.attrs ? menu.attrs(rowSelection.selectedRowKeys) : {}"
        v-on="menu.ons ? menu.ons(rowSelection.selectedRowKeys, emit) : {}"
        v-permission="menu.permission"
        class="table-header-btn"
        >{{
          menu.text ? menu.text(rowSelection.selectedRowKeys) : ''
        }}</component
      >
    </template>
  </div>
</template>

<script setup>
import { inject } from 'vue'

const props = defineProps({
  menus: {
    type: Array,
    default: () => {
      return []
    },
  },
  rowSelection: Object,
})

const emit = inject('emits')
</script>

<style lang="scss">
.dynamic-table__header__menu-right {
  > * {
    margin-left: 8px;
  }
}
</style>
