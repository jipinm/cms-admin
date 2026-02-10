<template>
  <div v-if="navMenus.length <= 0" style="padding: 20px;">
    <a-alert message="无任何菜单" type="info" :closable="false" />
  </div>
  <template v-for="(navMenu, index) in navMenus" :key="navMenu.id ?? index">
    <template v-if="!!navMenu.meta?.isHide"></template>
    <a-menu-item v-else-if="!hasChildren(navMenu)" :key="navMenu.id">
      <template v-if="navMenu.meta?.icon" #icon>
        <span :class="['iconfont', 'icon', `${navMenu.meta.icon}`]"></span>
      </template>
      <template v-if="navMenu.meta && navMenu.meta?.type === 'link'">
        <EllipsisTooltip :title="navMenu.meta?.title" placement="right">
          <a
            :href="navMenu.path"
            target="_blank"
            v-html="getTitleName(navMenu.meta?.title)"
            @click.stop="() => { }"
          />
        </EllipsisTooltip>
      </template>
      <template v-else>
        <EllipsisTooltip :title="navMenu.meta?.title" placement="right">
          <div v-html="getTitleName(navMenu.meta?.title)" />
        </EllipsisTooltip>
        <div class="navMenu-collect">
          <slot name="navMenu-collect" :navMenu="navMenu"></slot>
        </div>
      </template>
    </a-menu-item>
    <a-sub-menu v-else :key="navMenu.id ?? index">
      <template #title>
        <EllipsisTooltip :title="navMenu.meta?.title" placement="right">
          <div v-html="getTitleName(navMenu.meta?.title)" />
        </EllipsisTooltip>
      </template>
      <template v-if="navMenu.meta?.icon" #icon>
        <span :class="['iconfont', 'icon', `${navMenu.meta.icon}`]"></span>
      </template>
      <NavMenu :searchKey="searchKey" :nav-menus="navMenu.children">
        <template #navMenu-collect="{navMenu}">
          <slot name="navMenu-collect" :navMenu="navMenu"></slot>
        </template>
      </NavMenu>
    </a-sub-menu>
  </template>
</template>

<script setup>

import { useRouter } from 'vue-router';
import EllipsisTooltip from './EllipsisTooltip/EllipsisTooltip.vue';

const props = defineProps({
  navMenus: {
    type: Array,
    default: () => []
  },
  searchKey: {
    type: String,
    default: () => ''
  },
  customRender: Object
})
const router = useRouter()
const getTitleName = (title) => {
  if (props.searchKey) {
    const startLength = title.indexOf(props.searchKey)
    if (startLength !== -1) {
      const splitLength = startLength + props.searchKey.length
      const lastLength = title.length
      return `${title.substring(0, startLength)}<b>${props.searchKey}</b>${title.substring(splitLength, lastLength)}`
    } else {
      return title
    }
  } else {
    return title
  }
}

const getMenuIcon = (name) => {
  try {
    return props.customRender.menuIcon(name)
  } catch {
    return name
  }
}

const hasChildren = (item) => {
  return item.children && !item.children.every((item) => item.meta.hidden)
}

const routeTo = (item) => {
  router.push({ name: item.name })
}
</script>

<style lang="less">
.isCollapse {
  #sysMenu {
    a::before {
      content: none !important;
    }
    .ant-menu {
      .icon {
        width: 16px;
        height: 16px;
        margin-left: 6px;
      }
      .ant-menu-item {
        white-space: inherit;
      }
      .ant-menu-item {
        > * {
          transform: translateX(-2px);
        }
      }
      .ant-menu-submenu {
        .ant-menu-submenu-title > * {
          transform: translateX(-2px);
        }
      }
    }
  }
}
#sysMenu {
  a::before {
    content: none !important;
  }
  .ant-menu-inline {
    border: none;
  }
  .ant-menu {
    font-weight: 600 !important;
    .icon {
      width: 16px;
      height: 16px;
    }
    .ant-menu-title-content {
      height: 40px;
      line-height: 40px;
      .hoverAnimation {
        display: inline-block;
        text-overflow: ellipsis;
        width: 100%;
        overflow: hidden;
        padding: 0;
      }
      // .hoverAnimation:hover {
      //   display: inline-block;
      //   overflow: hidden;
      //   width: auto;
      //   text-overflow: inherit;
      //   padding: 0;
      //   animation: scrollText 5s linear infinite;
      // }
      // @keyframes scrollText {
      //   0% { transform: translateX(0%) }
      //   100% { transform: translateX(-50%) }
      // }
    }
    .ant-menu-sub {
      background: #ffffff !important;
      border-radius: 2px !important;
    }
    .ant-menu-item-active {
      border-radius: 2px !important;
    }
    .ant-menu-submenu-title {
      color: #000000;
      width: 100%;
      margin: 0;
      border-radius: 2px!important;
    }
    .ant-menu-submenu-selected {
      // .ant-menu-submenu-title~ul:has(.ant-menu-item-selected) {
      &>.ant-menu-submenu-title {
        color: #176bf8 !important;
        border-radius: 2px!important;
      }
    }
    .ant-menu-item {
      // width: calc(100% + 6px)!important;
      width: 100%;
      margin: 0;
      > * {
        transform: translateX(-12px);
      }
      color: rgba(0, 0, 0, 0.88);
    }
    .ant-menu-submenu {
      // width: calc(100% + 6px)!important;
      width: 100%;
      margin: 0;
      .ant-menu-submenu-title > * {
        color: rgba(0, 0, 0, 0.88);
        transform: translateX(-12px);
      }
      .ant-menu-submenu-arrow{
        transform: translate(4px)!important;
      }
    }
    // 选中菜单状态
    .ant-menu-item-selected {
      background-color: #ebf2ff !important;
      color: #176bf8 !important;
      border-radius: 2px!important;
    }

    .ant-menu-item a:hover {
      background: transparent !important;
    }
  }
}
.navMenu-collect {
  margin-left: 6px;
}
</style>
