<template>
  <div class="header-admin">
    <div class="left">
      <slot name="logo"></slot>
    </div>
    <div class="center">
      <slot name="favorites"></slot>
    </div>
    <div class="right">
      <slot name="right"></slot>
      <BellOutlined style="font-size: 16px" />
      <div class="user-bar">
        <div class="avatar">
          <slot name="avatar">
            <UserOutlined style="color: #ffffff" />
          </slot>
        </div>
        <a-dropdown>
          <div class="name">
            <span>{{ userInfo.userName || '--' }}</span>
            <DownOutlined style="padding-left: 8px; font-size: 10px" />
          </div>
          <template #overlay>
            <a-menu>
              <template v-for="item in userDropdown" :key="item.key">
                <a-menu-item @click="item.handle">
                  <component :is="item.icon" style="margin-right: 8px" />
                  <span>{{ item.text }}</span>
                </a-menu-item>
              </template>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
    </div>
  </div>
</template>

<script setup>
import { inject, computed } from 'vue'
import {
  BellOutlined,
  UserOutlined,
  DownOutlined,
  ExportOutlined,
} from '@ant-design/icons-vue'

let userInfo = inject('userInfo')

const layoutProvide = inject('layout') || {}

const userDropdown = computed(() => {
  return (
    layoutProvide.userDropdown || [
      {
        key: 'outLogin',
        handle: () => handleUser('outLogin'),
        icon: ExportOutlined,
        text: '返回主站',
      },
    ]
  )
})

if (!userInfo && import.meta.env.DEV) {
  userInfo = {}
  console.error('顶部用户信息通过inject注入，请检查是否正确注入')
}

const handleUser = (key) => {}
</script>

<style lang="less" scoped>
.header-admin {
  width: 100%;
  height: 48px;
  border-bottom: 1px solid #f5f5f5;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
  box-sizing: border-box;
  .left {
    display: flex;
    align-items: center;
    .img {
      width: 143px;
      height: auto;
    }
  }
  .right {
    display: flex;
    .user-bar {
      display: flex;
      align-items: center;
      .avatar {
        width: 24px;
        height: 24px;
        border-radius: 24px;
        margin-left: 32px;
        background: #081225;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-right: 8px;
      }
      .name {
        height: 20px;
        cursor: pointer;
        display: flex;
        align-items: center;
      }
    }
  }
  .center {
    flex: 1 1 0%;
    min-width: 0;
    display: flex;
    margin-left: 16px;
    margin-right: 24px;
  }
}
</style>
