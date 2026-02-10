<template>
  <div class="route-tags">
    <context-menu
      class="right-menu"
			:target="contextMenuTarget"
			:show="contextMenuVisible"
			@update:show="(show) => (contextMenuVisible = show)"
			@get-context-menu="handleTabContextMenu"
    >
      <div :class="['right-menu-item', viewTagLength === 1 ? 'disabled' : '']" @click="closeTabs">
				<close-outlined class="chery-header-tags-right" />
				<div class="pl-3 chery-header-tags-right-font">关闭</div>
			</div>
			<div :class="['right-menu-item', viewTagLength === 1 ? 'disabled' : '']" @click="closeOtherTabs">
				<close-outlined class="chery-header-tags-right" />
				<div class="pl-3 chery-header-tags-right-font">关闭其他</div>
			</div>
    </context-menu>
    <a-tabs
      v-if="showIt"
      v-model:activeKey="activeKey"
      type="editable-card"
      class="route-admin-tabs"
      hide-add
      @edit="onTabRemove"
      @tabClick="onTabClick"
      @mouseup="onTabUp"
    >
      <template v-if="tagList.length > 7" #leftExtra>
        <div class="e-admin-tabs-arrow" @click="scrollLeft">
          <left-outlined />
        </div>
      </template>
      <template v-if="tagList.length > 7" #rightExtra>
        <div class="e-admin-tabs-arrow" @click="scrollRight">
          <div class="closeIcon" @click="closeOtherTabs">
            <CloseCircleOutlined style="font-size: 14px;" />
          </div>
          <right-outlined />
        </div>
      </template>
      <a-tab-pane
        v-for="tag in tagList"
        :key="tag.fullPath"
        :tab="tag.meta.title"
        :closable="!tag.meta.affix && tagList.length !== 1"
      />
    </a-tabs>
  </div>
</template>

<script setup>
  import { ref, watch, onMounted, provide, computed, nextTick, onBeforeUnmount } from 'vue'
  import ContextMenu from './ContextMenu.vue'
  import { LeftOutlined, RightOutlined, DownOutlined, CloseOutlined, CloseCircleOutlined } from '@ant-design/icons-vue'
  import { useRouter } from 'vue-router'
  import { useViewTagsStore } from '../stores/viewTags.js'
  import { useKeepAliveStore } from '../stores/keepAlive.js'
  import { useUserInfo } from '@/stores/userInfo'
  import Sortable from 'sortablejs'

  // const viewTagsStore = useViewTagsStore()
  const keepAliveStore = useKeepAliveStore()
  const viewTagsStore = ref(null)
  const viewTagLength = computed(() => {
    return viewTagsStore.value.viewTags ? viewTagsStore.value.viewTags.length : 0
  })

  const router = useRouter()
  const stores = useUserInfo()
    // 或者监听 user 变化
    watch(
      () => stores,
      (newVal) => {
        if (newVal) {
          viewTagsStore.value = useViewTagsStore()
        }
      },
      { immediate: true }
    )

  const activeKey = ref(router.currentRoute.value.fullPath)
  const tagList = ref(viewTagsStore.value.viewTags)

  const showIt = ref(true)
  // 拖动功能
  const rowDrop = () => {
    Sortable.create(document.querySelector(`.route-admin-tabs .ant-tabs-nav-list`), {
      handle: `.ant-tabs-tab`,
      animation: 300,
      ghostClass: 'ghost',
      bubbleScroll: true,
      dragoverBubble: true,
      onUpdate: (evt) => {
        evt.stopPropagation();
        const { oldIndex, newIndex } = evt
        if (oldIndex === newIndex) {
          return
        }
        const curRow1 = tagList.value.splice(oldIndex, 1)[0]
        tagList.value.splice(newIndex, 0, curRow1)
        
        viewTagsStore.value.reset(tagList.value)
      }
    });
  }

  // 存储DOM引用，以便在组件卸载时清除
  const domReferences = {
    tabNavList: null,
    tabWrapEl: null
  }

  // 增加tag
  const addViewTags = (route) => {
    activeKey.value = route.fullPath
    if (route.name && !route.meta.fullpage) {
      viewTagsStore.value.add(route)
      keepAliveStore.add(route.name)
    }
  }

  // 自定义事件处理函数，用于清理
  const handleCacheChanged = (event) => {
    // 已经在closeSelectedTag函数中处理，这里不需要重复
  }

  // 监听当前路由
  const stopRouteWatch = watch(
    () => router.currentRoute.value,
    (to) => {
      activeKey.value = to.fullPath
      addViewTags(to)
    },
    { immediate: true }
  )

  // 右键菜单相关项---开始
	const contextMenuTarget = ref(null)
	const contextMenuVisible = ref(false)
	const currentContextMenuTabIndex = ref(0)
  // TAB 关闭
	const closeTabs = () => {
		contextMenuVisible.value = false
		const nowTag = getCurrentTag()
		if (nowTag && !nowTag.meta.affix) {
			closeSelectedTag(nowTag)
		}
	}
	const handleTabContextMenu = (evt) => {
		// evt.preventDefault()
		let target = evt.target
		// 修复关闭时出现"使用了错误的类型或对象"的问题
		while (target && !target.classList.contains('ant-tabs-tab')) {
			if (target.classList.contains('ant-tabs')) {
				currentContextMenuTabIndex.value = 0
				return
			}
			target = target.parentNode
      if (!target) break // 防止target为null导致访问parentNode出错
		}

    // 安全获取tabList
    if (target) {
      const tabList = document.querySelectorAll('.route-admin-tabs .ant-tabs-nav-list .ant-tabs-tab')
      if (tabList && tabList.length) {
        currentContextMenuTabIndex.value = Array.from(tabList).findIndex((tab) => tab === target)
      }
    }
	}

  // 处理鼠标放开事件
	const onTabUp = (e) => {
		// 鼠标中键
		if (e.which === 2) {
			handleTabContextMenu(e)
			closeTabs()
		}
	}

  const getTabWrapEl = () => {
    const el = document.querySelector('.route-admin-tabs .ant-tabs-nav-wrap')
    // 保存引用以便清理
    if (el) {
      domReferences.tabWrapEl = el
    }
    return el
  }
  // 右键菜单相关项---结束
  const scrollLeft = (e) => {
    if (e) e.preventDefault()
    const wrapEl = getTabWrapEl()
    if (wrapEl) {
      const wheelEvent = new WheelEvent('wheel', { deltaX: 0, deltaY: -100 })
      wrapEl.dispatchEvent(wheelEvent)
    }
  }

  const scrollRight = (e) => {
    if (e) e.preventDefault()
    const wrapEl = getTabWrapEl()
    if (wrapEl) {
      const wheelEvent = new WheelEvent('wheel', { deltaX: 0, deltaY: 100 })
      wrapEl.dispatchEvent(wheelEvent)
    }
  }

  // 高亮tag
  const isActive = (route) => {
    return route.fullPath === router.currentRoute.value.fullPath
  }

  // 关闭tag
  const closeSelectedTag = (tag, autoPushLatestView = true) => {
    if (!tag || !viewTagsStore.value.viewTags || viewTagsStore.value.viewTags.length === 1) {
      return
    }
    viewTagsStore.value.remove(tag)

    // 确保从keepAlive缓存中删除
    if (tag.name) {
      // 先从keepAlive缓存中移除
      keepAliveStore.remove(tag.name)

      // 利用nextTick确保DOM更新后再重置缓存
      nextTick(() => {
        // 通过在sessionStorage中直接更新，确保所有组件能感知缓存变化
        try {
          const currentCache = JSON.parse(sessionStorage.getItem('keepAlive') || '[]')
          const updatedCache = currentCache.filter(item => item !== tag.name)
          sessionStorage.setItem('keepAlive', JSON.stringify(updatedCache))
        } catch (error) {
          console.error('处理sessionStorage缓存时出错:', error)
        }

        // 额外触发一个自定义事件，确保其他可能的监听者能感知到变化
        window.dispatchEvent(new CustomEvent('vue-route-cache-changed', {
          detail: { name: tag.name, action: 'removed' }
        }))
      })
    }

    if (autoPushLatestView && isActive(tag)) {
      const latestView = tagList.value.slice(-1)[0]
      if (latestView) {
        router.push(latestView)
      } else {
        router.push('/')
      }
    }
  }

  const onTabRemove = (tabKey, action) => {
    if (action === 'remove') {
      const tag = tagList.value.find((tag) => tag.fullPath === tabKey)
      if (tag) {
        closeSelectedTag(tag)
      }
    }
  }

  const emit = defineEmits(['clickTab'])
  const onTabClick = (tab) => {
    router.push(tab)
    emit('clickTab', tab)
  }

  const getCurrentTag = () => {
    return tagList.value.find((tag) => tag.fullPath === activeKey.value)
  }

  // TAB 关闭其他
  const closeOtherTabs = () => {
    contextMenuVisible.value = false
    const nowTag = getCurrentTag()

    if (!nowTag) return

    // 判断是否当前路由，否的话跳转
    if (router.currentRoute.value.fullPath !== nowTag.fullPath) {
      router.push({
        path: nowTag.fullPath,
        query: nowTag.query
      })
    }
    const tags = [...tagList.value]
    tags.forEach((tag) => {
      // eslint-disable-next-line eqeqeq
      if ((tag.meta && tag.meta.affix) || nowTag.fullPath === tag.fullPath) {
        return true
      } else {
        closeSelectedTag(tag, false)
      }
    })
  }

  onMounted(() => {
    try {
      const tabNavList = document.querySelector('.route-admin-tabs .ant-tabs-nav-list')
      if (tabNavList) {
        contextMenuTarget.value = tabNavList
        // 保存引用以便清理
        domReferences.tabNavList = tabNavList
      }

      // 添加缓存变更监听器
      window.addEventListener('vue-route-cache-changed', handleCacheChanged)
    } catch (error) {
      console.error('Tags组件挂载时出错:', error)
    }
    rowDrop()
  })

  onBeforeUnmount(() => {
    try {
      // 清理DOM引用
      contextMenuTarget.value = null
      domReferences.tabNavList = null
      domReferences.tabWrapEl = null

      // 停止路由监听
      if (stopRouteWatch) {
        stopRouteWatch()
      }

      // 移除事件监听
      window.removeEventListener('vue-route-cache-changed', handleCacheChanged)

      console.log('Tags组件已卸载，资源已清理')
    } catch (error) {
      console.error('Tags组件卸载时出错:', error)
    }
  })
</script>

<style lang="less">
.ant-tabs-dropdown-menu {
  .ant-tabs-dropdown-menu-item {
    .ant-tabs-dropdown-menu-title-content {
      display: flex;
      justify-content: space-between;
      height: 25px;
      line-height: 25px;
    }
  }
}
.route-tags {
  .route-admin-tabs {
    &.ant-tabs {
      background: #ffffff;
      z-index: 99;
      .ant-tabs-nav {
        margin-bottom: 0;
        .ant-tabs-extra-content {
          display: flex;
          z-index: 1;
        }
        .ant-tabs-nav-wrap {
          .ant-tabs-ink-bar {
            visibility: hidden;
          }
          .ant-tabs-tab-with-remove {
            padding-right: 4px;
          }
          .ant-tabs-tab {
            background: none;
            height: 34px;
            line-height: 34px;
            transition:
              background-color 0.3s,
              color 0.3s;
            padding: 0 16px;
            border-radius: 0;
            border: none;
            margin: 0;
            color: #86909c;
            .ant-tabs-tab-btn {
              user-select: none;
              color: rgba(0, 0, 0, 0.65);
            }
            .ant-tabs-tab-remove {
              margin: 0;
              padding: 0 5px;
            }
          }
          .ant-tabs-tab-active {
            background: #f5f5f5;
            border-bottom: none;
            .ant-tabs-tab-btn {
              color: rgba(0, 0, 0, 0.88)!important;
            }
          }
        }
      }

      .e-admin-tabs-drop,
      .e-admin-tabs-arrow,
      .ant-tabs-nav-operations .ant-tabs-nav-more {
        padding: 0;
        width: auto!important;
        min-width: 34px;
        height: 34px;
        line-height: 34px;
        text-align: center;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        .closeIcon {
          padding: 11px 12px;
        }
        .closeIcon:hover {
          background: #f5f5f5;
          border-radius: 2px;
        }
        .anticon {
          width: 20px;
          font-size: 12px;
          vertical-align: -1px;
          display: flex;
          justify-content: center;
        }
      }
    }
  }
  .right-menu {
    position: fixed;
    z-index: 1001;
    border: 1px solid #eee;
    box-shadow: 0 0.5em 1em 0 rgb(0 0 0 / 10%);
    border-radius: 1px;
    background: #ffffff;
    .right-menu-item {
			display: flex;
			align-items: center;
			text-align: center;
			padding: 10px 10px;
			color: #333;
			cursor: pointer;
			&:hover {
				background: #ffffff;
			}
		}
    .disabled {
      opacity: 0.25;
    }
  }
  .chery-header-tags-right {
    margin-right: 5px;
  }
}
</style>
