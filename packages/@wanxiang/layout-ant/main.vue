<template>
  <template v-if="!__POWERED_BY_QIANKUN__">
    <a-layout theme="light" style="height: 100%" :version="VERSION">
      <a-layout-header style="background: #fff; height: auto; padding: 0">
        <user-bar :customRender="customRender">
          <template #logo>
            <slot name="logo"></slot>
          </template>
          <template #favorites>
            <slot name="favorites"></slot>
          </template>
          <template #right>
            <slot name="user-bar-right"></slot>
          </template>
          <template #avatar>
            <slot name="avatar"></slot>
          </template>
        </user-bar>
      </a-layout-header>
      <a-layout>
        <Splitpanes
          class="default-theme splitpanes"
          style="height: 100%"
          @resized="paneResize"
        >
          <pane
            v-if="showIt"
            :size="currentSize"
            :min-size="minSize"
            :max-size="maxSize"
            class="scrollHeight"
          >
            <a-layout-sider
              class="aminui-side-layout"
              v-model:collapsed="menuIsCollapse"
              :trigger="null"
              collapsible
              theme="light"
              :collapsedWidth="sideMenuWidth + 'px'"
            >
              <div
                :class="
                  menuIsCollapse
                    ? 'aminui-side isCollapse'
                    : 'aminui-side isExpand'
                "
              >
                <template v-if="showSearch">
                  <template v-if="menuIsCollapse">
                    <div class="searchBtn" @click="focusSearch">
                      <SearchOutlined />
                    </div>
                  </template>
                  <template v-else>
                    <a-input
                      v-model:value="searchKey"
                      placeholder="搜索"
                      :style="'width: calc(100% - 24px); margin: 1px 12px;'"
                      allowClear
                      ref="searchInputRef"
                      @change="debouncedOnSearch"
                    >
                      <template #suffix>
                        <SearchOutlined
                          style="margin-right: 4px; color: #081225"
                        />
                      </template>
                    </a-input>
                  </template>
                </template>
                <div id="sysMenu" class="adminui-side-scroll">
                  <a-menu
                    v-model:openKeys="openKeys"
                    v-model:selectedKeys="selectedKeys"
                    theme="light"
                    mode="inline"
                    @select="onSelect"
                  >
                    <NavMenu
                      :searchKey="searchKey"
                      :nav-menus="filterMenu"
                      :customRender="customRender"
                    >
                      <template #navMenu-collect="{ navMenu }">
                        <slot name="main-collect" :navMenu="navMenu"></slot>
                      </template>
                    </NavMenu>
                  </a-menu>
                </div>
                <view @click="toggleCollapsed" class="bottumBtn">
                  <MenuUnfoldOutlined class="btn" v-if="menuIsCollapse" />
                  <MenuFoldOutlined class="btn" v-else />
                </view>
              </div>
            </a-layout-sider>
          </pane>
          <pane class="scrollHeight">
            <a-layout-content class="main-content-wrapper">
              <!-- <Tags @clickTab="clickTab" /> -->
              <Tags />
              <Breadcrumb />
              <div id="adminui-main" class="adminui-main">
                <!-- 使用路由的name或path作为key，而不是fullPath，这样即使query参数变化，组件实例也会被重用 -->
                <router-view v-slot="{ Component }">
                  <keep-alive :exclude="doNotCacheViews" :max="availableSlots">
                    <component
                      :is="Component"
                      :key="getComponentKey(nowRouter)"
                    />
                  </keep-alive>
                </router-view>
                <slot></slot>
              </div>
            </a-layout-content>
          </pane>
        </Splitpanes>
      </a-layout>
    </a-layout>
  </template>
  <template v-else>
    <!-- 使用路由的name或path作为key，而不是fullPath，这样即使query参数变化，组件实例也会被重用 -->
    <router-view v-slot="{ Component }">
      <keep-alive :exclude="doNotCacheViews" :max="availableSlots">
        <component :is="Component" :key="getComponentKey(nowRouter)" />
      </keep-alive>
    </router-view>
  </template>
</template>

<script setup>
import {
  nextTick,
  inject,
  ref,
  computed,
  watch,
  onMounted,
  provide,
  onBeforeUnmount,
} from 'vue'
import { useRouter } from 'vue-router'

import { Splitpanes, Pane } from 'splitpanes'
import { match, pinyin } from 'pinyin-pro'
import 'ant-design-vue/dist/reset.css'
import 'splitpanes/dist/splitpanes.css'

const menuIsCollapse = ref(false)
const sideMenuWidth = computed(() => {
  return menuIsCollapse.value ? 208 : 68
})

const showIt = ref(true)
// 监听侧边栏折叠状态变化，更新当前宽度
watch(
  () => menuIsCollapse.value,
  (newValue) => {
    showIt.value = false
    nextTick(() => {
      const width = window.localStorage.getItem('splitpanesWidth')
      if(newValue) {
        currentSize.value = 68 / window.innerWidth * 100
      } else {
        currentSize.value = width ? width.slice(0, -1) : (208 / window.innerWidth * 100)
      }
      showIt.value = true
    })
  }
)

// 当前的侧边栏宽度
const currentSize = ref((208 / window.innerWidth) * 100)
const initCurrentSize = () => {
  nextTick(() => {
    const width = window.localStorage.getItem('splitpanesWidth')
    currentSize.value = width ? width.slice(0, -1) : (208 / window.innerWidth * 100)
  })
}
const minSize = computed(() => {
  return (68 / window.innerWidth) * 100
})
const maxSize = computed(() => {
  return ((208 * 2) / window.innerWidth) * 100
})

const paneResize = (evt) => {
  console.log('paneResizeevt', evt)
  if (evt.length > 1) {
    const _nowSize = evt[0]?.size
    const _minSize = evt[0]?.min
    if (_nowSize <= _minSize) {
      menuIsCollapse.value = true
    } else {
      menuIsCollapse.value = false
      if(evt[1].size) {
        const splitpanesWidth = document.querySelector('.splitpanes__pane.scrollHeight').style.width
        window.localStorage.setItem('splitpanesWidth', splitpanesWidth)
      } else {
        setSplitpanesWidth()
      }
    }
  }
}
const setSplitpanesWidth = () => { 
  setTimeout(() => { 
    const splitpanesEl = document.querySelector('.splitpanes__pane.scrollHeight')
    const width = window.localStorage.getItem('splitpanesWidth')
    if(width) splitpanesEl.style.width = width
  }, 50)
} 

import {
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  SearchOutlined,
} from '@ant-design/icons-vue'

import UserBar from './components/UserBar.vue'
import NavMenu from './components/NavMenu.vue'
import Tags from './components/Tags.vue'
import Breadcrumb from './components/Breadcrumb.vue'
// import systemRouter from '@/router/systemRoutes'

import { useMenuStore } from './stores/menu'
import { useKeepAliveStore } from './stores/keepAlive'
import { useViewTagsStore } from './stores/viewTags'
const viewTagsStore = useViewTagsStore()

import { VERSION } from './version'

defineProps({
  customRender: {
    type: Object,
  },
})

const { showSearch } = inject('layout') || {}

const __POWERED_BY_QIANKUN__ = inject('__POWERED_BY_QIANKUN__')

// 提供一个标志，表示当前组件是否处于活动状态
const isActive = ref(true)
provide('isLayoutActive', isActive)

const menuStore = useMenuStore()
const keepAliveStore = useKeepAliveStore()
const doNotCacheViews = keepAliveStore.keepAliveRoute

// 添加刷新计数器，用于刷新组件
const refreshCounter = ref({})

const selectedKeys = ref([])
const openKeys = ref([])
const menu = computed(() => menuStore.menuList)
const filterMenu = ref([])

const searchKey = ref('')

const router = useRouter()
const nowRouter = ref(router.currentRoute.value)

// 全局共享缓存管理器 - 使用函数闭包确保方法始终可用
const createCacheManager = () => {
  // 内部状态
  const state = {
    MAX_TOTAL_CACHE: 10,
    masterCachedRoutes: new Set(),
    subappCachedRoutes: new Set(),
    // 添加上次清理时间
    lastCleanupTime: Date.now(),
  }

  // 创建管理器实例
  const manager = {
    // 暴露状态以便调试
    state,

    // 获取总缓存限制
    getMaxCache: () => state.MAX_TOTAL_CACHE,

    // 获取主应用缓存数量
    getMasterCacheCount: () => state.masterCachedRoutes.size,

    // 获取子应用缓存数量
    getSubappCacheCount: () => state.subappCachedRoutes.size,

    // 获取总缓存数量
    getTotalCacheCount: () =>
      state.masterCachedRoutes.size + state.subappCachedRoutes.size,

    // 获取主应用可用缓存槽位数量
    getMasterAvailableSlots: () =>
      Math.max(0, state.MAX_TOTAL_CACHE - state.subappCachedRoutes.size),

    // 获取子应用可用缓存槽位数量
    getSubappAvailableSlots: () =>
      Math.max(0, state.MAX_TOTAL_CACHE - state.masterCachedRoutes.size),

    // 添加主应用缓存
    addMasterCache: (routeId) => {
      if (!routeId) return
      state.masterCachedRoutes.add(routeId)
      manager.syncCacheState()
      manager.checkAndCleanup() // 检查是否需要清理
    },

    // 添加子应用缓存
    addSubappCache: (routeId) => {
      if (!routeId) return
      state.subappCachedRoutes.add(routeId)
      manager.syncCacheState()
      manager.checkAndCleanup() // 检查是否需要清理
    },

    // 移除主应用缓存
    removeMasterCache: (routeId) => {
      if (!routeId) return
      state.masterCachedRoutes.delete(routeId)
      manager.syncCacheState()
    },

    // 移除子应用缓存
    removeSubappCache: (routeId) => {
      if (!routeId) return
      state.subappCachedRoutes.delete(routeId)
      manager.syncCacheState()
    },

    // 同步缓存状态
    syncCacheState: () => {
      try {
        window.dispatchEvent(
          new CustomEvent('global-cache-updated', {
            detail: {
              masterCacheCount: manager.getMasterCacheCount(),
              subappCacheCount: manager.getSubappCacheCount(),
              totalCacheCount: manager.getTotalCacheCount(),
              masterAvailableSlots: manager.getMasterAvailableSlots(),
              subappAvailableSlots: manager.getSubappAvailableSlots(),
            },
          })
        )
      } catch (err) {
        console.error('触发缓存更新事件失败:', err)
      }
    },

    // 检查并清理缓存，防止内存泄漏
    checkAndCleanup: () => {
      try {
        const now = Date.now()
        // 每30分钟或当缓存总量超过阈值时执行清理
        const CLEANUP_INTERVAL = 30 * 60 * 1000 // 30分钟
        const MAX_CACHE_SIZE = state.MAX_TOTAL_CACHE * 2 // 允许的最大总缓存数

        if (
          now - state.lastCleanupTime > CLEANUP_INTERVAL ||
          manager.getTotalCacheCount() > MAX_CACHE_SIZE
        ) {
          console.log('执行缓存清理...')

          // 强制清理超出限制的缓存
          if (state.masterCachedRoutes.size > state.MAX_TOTAL_CACHE) {
            // 保留最新的MAX_TOTAL_CACHE个项目
            const toKeep = [...state.masterCachedRoutes].slice(
              -state.MAX_TOTAL_CACHE
            )
            state.masterCachedRoutes.clear()
            toKeep.forEach((item) => state.masterCachedRoutes.add(item))
            console.log(`主应用缓存清理完成，保留了${toKeep.length}项`)
          }

          if (state.subappCachedRoutes.size > state.MAX_TOTAL_CACHE) {
            // 保留最新的MAX_TOTAL_CACHE个项目
            const toKeep = [...state.subappCachedRoutes].slice(
              -state.MAX_TOTAL_CACHE
            )
            state.subappCachedRoutes.clear()
            toKeep.forEach((item) => state.subappCachedRoutes.add(item))
            console.log(`子应用缓存清理完成，保留了${toKeep.length}项`)
          }

          state.lastCleanupTime = now
          manager.syncCacheState()
        }
      } catch (error) {
        console.error('缓存清理失败:', error)
      }
    },

    // 释放资源
    dispose: () => {
      try {
        state.masterCachedRoutes.clear()
        state.subappCachedRoutes.clear()
        manager.syncCacheState()
        console.log('缓存管理器资源已释放')
      } catch (error) {
        console.error('释放缓存管理器资源失败:', error)
      }
    },
  }

  return manager
}

// 定义事件处理函数，以便可以正确移除
const handleVueRouteCacheChanged = (event) => {
  if (event.detail && event.detail.name && event.detail.action === 'removed') {
    console.log('接收到缓存变更事件:', event.detail)
    // 刷新组件，确保在下次访问时重新创建
    refreshComponent(event.detail.name)

    // 修正从缓存管理器中移除的逻辑
    removeFromCache(event.detail.name)
  }
}

const handleGlobalCacheUpdated = (event) => {
  console.log('全局缓存状态更新:', event.detail)
  // 更新可用槽位
  updateAvailableSlots()
}

const handleBeforeUnload = () => {
  if (
    window.__CACHE_MANAGER__ &&
    typeof window.__CACHE_MANAGER__.dispose === 'function'
  ) {
    window.__CACHE_MANAGER__.dispose()
    window.__CACHE_MANAGER__ = null
  }
}

// qiankun事件处理函数
const handleQiankunBeforeMount = () => {
  console.log('子应用即将挂载')
  isActive.value = true
}

const handleQiankunBeforeUnmount = () => {
  console.log('子应用即将卸载')
  // 不设置为 false，保持组件状态
}

const handleAppDeactivated = (event) => {
  if (event.detail && event.detail.name === 'dms') {
    console.log('子应用收到停用事件')
  }
}

// 初始化全局缓存管理器
const initCacheManager = () => {
  // 如果尚未创建，则创建并赋值给全局
  if (!window.__CACHE_MANAGER__) {
    console.log('创建新的缓存管理器')
    window.__CACHE_MANAGER__ = createCacheManager()

    // 添加页面卸载时的清理
    window.addEventListener('beforeunload', handleBeforeUnload)
  }
  return window.__CACHE_MANAGER__
}

// 确保缓存管理器已初始化
const cacheManager = initCacheManager()

// 根据应用类型获取可用缓存槽位数量，使用ref而非computed以避免可能的循环依赖
const availableSlots = ref(7) // 默认值

// 安全地更新可用槽位
const updateAvailableSlots = () => {
  try {
    if (__POWERED_BY_QIANKUN__) {
      // 子应用
      availableSlots.value = cacheManager.getSubappAvailableSlots()
    } else {
      // 主应用
      availableSlots.value = cacheManager.getMasterAvailableSlots()
    }
  } catch (error) {
    console.error('更新可用缓存槽位时出错:', error)
    // 保持默认值
  }
}

// 当路由变化时更新缓存信息
const updateCacheInfo = (route) => {
  if (!route) return

  try {
    // 获取路由标识，优先使用name，没有则使用path
    const routeId = route.name || route.path
    if (!routeId) {
      console.warn('路由没有name或path属性:', route)
      return
    }

    // 根据路由路径判断而非应用环境判断
    const routePath = route.path || ''

    // 如果路径以/dms开头，则属于dms子应用
    if (routePath.startsWith('/dms')) {
      cacheManager.addSubappCache(routeId)
      console.log(`添加子应用缓存: ${routeId}, 路径: ${routePath}`)
    }
    // 如果路径以/ka开头，则属于ka子应用
    else if (routePath.startsWith('/ka')) {
      cacheManager.addSubappCache(routeId)
      console.log(`添加子应用缓存: ${routeId}, 路径: ${routePath}`)
    }
    // 否则认为是主应用
    else {
      cacheManager.addMasterCache(routeId)
      console.log(`添加主应用缓存: ${routeId}, 路径: ${routePath}`)
    }

    // 更新可用槽位
    updateAvailableSlots()
  } catch (error) {
    console.error('更新缓存信息时出错:', error)
  }
}

// 添加缓存清理方法，暴露给全局便于调试
const resetCache = () => {
  try {
    console.log('清理所有缓存...')
    cacheManager.state.masterCachedRoutes.clear()
    cacheManager.state.subappCachedRoutes.clear()
    cacheManager.syncCacheState()
    console.log('缓存已清理')

    // 输出详细的缓存信息
    console.log('===== 清理后缓存路由详情 =====')
    console.log('主应用已缓存路由:', [...cacheManager.state.masterCachedRoutes])
    console.log('子应用已缓存路由:', [...cacheManager.state.subappCachedRoutes])
    console.log('=============================')
  } catch (error) {
    console.error('清理缓存时出错:', error)
  }
}

// 暴露给全局，便于调试
window.resetCache = resetCache

// 修正从缓存中移除的逻辑
const removeFromCache = (routeId) => {
  if (!routeId) return

  try {
    // 检查主应用缓存
    if (cacheManager.state.masterCachedRoutes.has(routeId)) {
      cacheManager.removeMasterCache(routeId)
      console.log(`从主应用缓存中移除: ${routeId}`)
    }

    // 检查子应用缓存
    if (cacheManager.state.subappCachedRoutes.has(routeId)) {
      cacheManager.removeSubappCache(routeId)
      console.log(`从子应用缓存中移除: ${routeId}`)
    }

    // 更新可用槽位
    updateAvailableSlots()
  } catch (error) {
    console.error('从缓存中移除时出错:', error)
  }
}

// 获取组件的key，如果需要刷新，则附加一个计数器
const getComponentKey = (route) => {
  // 安全处理 route.query，避免 undefined 或 null 导致的错误
  const queryKeys =
    route.query && typeof route.query === 'object'
      ? Object.keys(route.query).sort().join('_')
      : ''
  const baseKey = `${route.name || route.path}_${queryKeys}`
  // 如果该路由需要刷新，则添加计数器
  if (refreshCounter.value[route.name]) {
    return `${baseKey}-${refreshCounter.value[route.name]}`
  }
  return route.path === '/dealerMgt/detail' ? route.path : baseKey
}

// 提供一个方法让外部组件可以触发页面刷新
const refreshComponent = (routeName) => {
  // 增加刷新计数器，强制组件重新渲染
  if (routeName) {
    refreshCounter.value[routeName] = (refreshCounter.value[routeName] || 0) + 1
    console.log('刷新组件:', routeName, refreshCounter.value[routeName])
  }
}

// 提供给子组件使用
provide('refreshComponent', refreshComponent)

// 处理 qiankun 生命周期钩子
if (__POWERED_BY_QIANKUN__) {
  // 监听 qiankun 生命周期事件
  window.addEventListener('qiankun:beforeMount', handleQiankunBeforeMount)

  window.addEventListener('qiankun:beforeUnmount', handleQiankunBeforeUnmount)

  // 清理事件监听器
  onBeforeUnmount(() => {
    window.removeEventListener('qiankun:beforeMount', handleQiankunBeforeMount)
    window.removeEventListener(
      'qiankun:beforeUnmount',
      handleQiankunBeforeUnmount
    )
  })
}

// 扁平化数组
const flattenArray = (arr) => {
  return arr.reduce((acc, val) => {
    if (val.children) {
      // 如果当前元素是数组，则递归扁平化它
      acc.push(...flattenArray(val.children))
    } else {
      // 如果当前元素不是数组，则直接添加到结果数组中
      acc.push(val)
    }
    return acc
  }, [])
}

const onSelect = (obj) => {
  try {
    const pathLength = obj.keyPath.length
    const pathId = obj.keyPath[pathLength - 1]
    const targetRoute = flattenArray(menuStore.menuList).find(
      (item) => item.id === pathId
    )
    if (targetRoute) router.push({ path: targetRoute.path })
    // // 设置选中
    selectedKeys.value = obj.selectedKeys
  } catch (error) {
    console.log(error)
  }
}

// 路由监听高亮
const showThis = () => {
  const currentRoute = router.currentRoute
  nextTick(() => {
    clickTab(currentRoute.value.path)
  })
}

const isPinyin = (str) => /^[a-zA-Z]+$/.test(str)

function debounce(fn, delay) {
  let timer = null
  return function (...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

const onSearch = () => {
  if (!searchKey.value) {
    filterMenu.value = menu.value.concat()
    return
  }
  // const key = searchKey.value.trim()
  const key = searchKey.value.trim()
  //const usePinyin = isPinyin(key)

  // 检查单个菜单项是否匹配
  // 检查单个菜单项是否匹配
  const isMatch = (router) => {
    const title = router.meta?.title || ''
    const usePinyin = isPinyin(key)
    
    // 直接文本匹配（忽略大小写）
    if (!usePinyin) {
      return title.toLowerCase().includes(key.toLowerCase())
    }
    
    const lowerKey = key.toLowerCase()
    
    // 策略1：标准首字母匹配
    const firstLetters = pinyin(title, { 
      pattern: 'first', 
      toneType: 'none',
      multiple: false
    }).replace(/\s+/g, '').toLowerCase()
    
    // 策略2：完整拼音匹配
    const fullPinyin = pinyin(title, { 
      toneType: 'none',
      multiple: false 
    }).replace(/\s+/g, '').toLowerCase()
    
    // 策略3：对于单个字母，进行更严格的验证
    if (lowerKey.length === 1) {
      // 检查这个字母是否真的可能出现在合理的拼音中
      const commonFirstLetters = 'abcdfghjklmnpqrstwxyz' // 常见的拼音首字母
      if (!commonFirstLetters.includes(lowerKey)) {
        return false
      }
    }
    
    // 大小写不敏感匹配
    return firstLetters.includes(lowerKey) || fullPinyin.includes(lowerKey)
  }

  // 递归过滤菜单，保留匹配项及其所有父级路径
  const filterMenus = (menus) => {
    const result = []
    
    menus.forEach(menuItem => {
      // 深拷贝当前菜单项
      const itemCopy = JSON.parse(JSON.stringify(menuItem))
      
      // 检查当前项是否匹配
      const currentMatch = isMatch(itemCopy)
      
      // 处理子菜单
      let hasMatchingChildren = false
      if (itemCopy.children && itemCopy.children.length > 0) {
        // 如果当前菜单项匹配，保留所有子菜单（不进行过滤）
        if (currentMatch) {
          // 标记该菜单项有匹配的子项（用于UI高亮）
          itemCopy.hasMatchingChildren = true
          // 注意：这里不修改 itemCopy.children，保留所有子菜单
        } else {
          // 如果当前项不匹配，递归过滤子菜单
          const filteredChildren = filterMenus(itemCopy.children)
          
          if (filteredChildren.length > 0) {
            itemCopy.children = filteredChildren
            hasMatchingChildren = true
            
            // 标记该菜单项有匹配的子项（用于UI高亮）
            itemCopy.hasMatchingChildren = true
          } else {
            // 如果没有匹配的子项，移除children属性
            delete itemCopy.children
          }
        }
      }
      
      // 如果当前项匹配或有匹配的子项，则保留
      if (currentMatch || hasMatchingChildren) {
        // 标记匹配状态（用于UI高亮）
        itemCopy.isMatched = currentMatch
        
        result.push(itemCopy)
      }
    })
    
    return result
  }

  // 执行过滤
  filterMenu.value = filterMenus(menu.value)

   // 展开所有筛选后的菜单项
  const expandFilteredMenus = (menus) => {
    const keysToExpand = []
    
    const traverse = (items) => {
      items.forEach(item => {
        // 如果菜单项有子菜单，则将其ID加入展开列表
        if (item.children && item.children.length > 0) {
          keysToExpand.push(item.id)
          traverse(item.children)
        }
      })
    }
    
    traverse(filterMenu.value)
    openKeys.value = keysToExpand
  }
  
  nextTick(() => {
    expandFilteredMenus(filterMenu.value)
  })
}

const debouncedOnSearch = debounce(onSearch, 300)

// 伸缩菜单
const toggleCollapsed = () => {
  menuIsCollapse.value = !menuIsCollapse.value
}

const searchInputRef = ref()
// 聚焦搜索框，并且展开
const focusSearch = () => {
  menuIsCollapse.value = false
  nextTick(() => {
    searchInputRef.value.focus()
  })
}

// 根据id返回所有父节点
const getParentNode = (list = [], fn = new Function('return {}')) => {
  if (!Array.isArray(list)) throw new Error(`'${list}' not an array.`)
  if (typeof fn !== 'function') throw new Error(`'${fn}' not a function.`)

  for (let i in list) {
    let item = JSON.parse(JSON.stringify(list[i])),
      {
        result = item.id,
        endTag = item.id === 10,
        childName = 'children',
        deleteChildren = true,
      } = fn(item),
      isDelet = deleteChildren && item[childName] && typeof result === 'object'
    if (endTag) {
      if (isDelet) delete item[childName]

      return [result]
    }

    if (item[childName]) {
      let node = getParentNode(item[childName], fn)
      if (node !== undefined) {
        if (isDelet) delete item[childName]
        return node.concat(result)
      }
    }
  }
}

// 点击标签
const clickTab = (routerName) => {
  selectedKeys.value = []
  let openKeysList = []
  const recursion = (routers) => {
    for (let i = 0; i < routers.length; i++) {
      const router = routers[i]
      if (router?.path && router.path === routerName) {
        // 多实例问题修复
        nowRouter.value = router
        selectedKeys.value = [router.id]

        getParentNode(filterMenu.value, (item) => {
          return {
            // 递归结果
            result: item.parentId,
            // 递归结束条件
            endTag: item.id === router.id,
            // 子项的名称
            childName: 'children',
            // 得到的结果是否删除子项
            deleteChildren: true,
          }
        })?.forEach((item) => {
          openKeysList.push(item)
        })
      } else {
        if (router?.children) {
          recursion(router.children)
        }
      }
    }
  }
  try {
    recursion(filterMenu.value || [])
    openKeys.value = openKeysList
  } catch (error) {
    console.log('error', error)
  }
}

// 优化缓存更新逻辑，减少频繁同步
let cacheUpdateTimer = null
const debouncedUpdateCacheInfo = (route) => {
  // 防抖处理，避免频繁更新
  if (cacheUpdateTimer) {
    clearTimeout(cacheUpdateTimer)
  }

  cacheUpdateTimer = setTimeout(() => {
    updateCacheInfo(route)
  }, 100) // 延迟100ms执行
}

// 立即处理当前路由，不等待onMounted
const initRouteCache = () => {
  try {
    console.log('初始化路由缓存...')
    console.log('当前路由:', router.currentRoute.value)

    // 记录当前路由到缓存
    updateCacheInfo(router.currentRoute.value)

    // 如果存在viewTags，也将其添加到缓存
    const viewTagsStore = useViewTagsStore()
    if (viewTagsStore && viewTagsStore.viewTags) {
      console.log('从viewTags初始化缓存...')
      console.log('现有viewTags:', viewTagsStore.viewTags)

      viewTagsStore.viewTags.forEach((tag) => {
        const routeId = tag.name || tag.path
        if (routeId) {
          if (tag.path && tag.path.startsWith('/dms')) {
            cacheManager.addSubappCache(routeId)
            console.log(`从Tag添加子应用缓存: ${routeId}, 路径: ${tag.path}`)
          } else if (tag.path && tag.path.startsWith('/ka')) {
            cacheManager.addSubappCache(routeId)
            console.log(`从Tag添加子应用缓存: ${routeId}, 路径: ${tag.path}`)
          } else {
            cacheManager.addMasterCache(routeId)
            console.log(`从Tag添加主应用缓存: ${routeId}, 路径: ${tag.path}`)
          }
        }
      })
    }

    // 更新可用槽位
    updateAvailableSlots()

    // 输出详细的缓存信息
    console.log('===== 初始化后缓存路由详情 =====')
    console.log('主应用已缓存路由:', [...cacheManager.state.masterCachedRoutes])
    console.log('子应用已缓存路由:', [...cacheManager.state.subappCachedRoutes])
    console.log('===============================')
  } catch (error) {
    console.error('初始化路由缓存时出错:', error)
  }
}

// 获取当前菜单的展开项 根据菜单路径匹配缓存中viewTags， 并删除不在路径中的tag
const removeInvalidViewTags = () => {
  // 获取当前菜单中的所有路由路径
  const validPaths = []

  const collectPaths = (menuList) => {
    menuList.forEach((item) => {
      if (item.path) {
        validPaths.push(item.path)
      }
      if (item.children) {
        collectPaths(item.children)
      }
    })
  }

  collectPaths(menuStore.menuList)

  // 如果有被过滤掉的标签，则逐个从缓存中删除
  // 倒序遍历，避免索引错位
  for (let i = viewTagsStore.viewTags.length - 1; i >= 0; i--) {
    const tag = viewTagsStore.viewTags[i]
    if (!validPaths.includes(tag.path)) {
      viewTagsStore.remove(tag) // 同步删除标签
      removeFromCache(tag.name) // 同步清除缓存
    }
  }
}

// 立即执行初始化
initRouteCache()

onMounted(() => {
  try {
    setSplitpanesWidth()
    initCurrentSize()
    console.log('主应用缓存数量:', cacheManager.getMasterCacheCount())
    console.log('子应用缓存数量:', cacheManager.getSubappCacheCount())

    // 再次输出详细的缓存信息，确认是否有变化
    console.log('===== 组件挂载后缓存路由详情 =====')
    console.log('主应用已缓存路由:', [...cacheManager.state.masterCachedRoutes])
    console.log('子应用已缓存路由:', [...cacheManager.state.subappCachedRoutes])
    console.log('=================================')
  } catch (error) {
    console.error('获取缓存数量时出错:', error)
  }

  onSearch()
  showThis()
  removeInvalidViewTags()

  // 确保所有路由都被添加到 keepAlive 缓存中
  const currentRoute = router.currentRoute.value
  if (currentRoute && currentRoute.name) {
    const limit =
      currentRoute.path &&
      (currentRoute.path.startsWith('/dms') ||
        currentRoute.path.startsWith('/ka'))
        ? cacheManager.getSubappAvailableSlots()
        : cacheManager.getMasterAvailableSlots()
    keepAliveStore.add(currentRoute.name, Math.max(1, limit))
    // 使用防抖的缓存更新
    debouncedUpdateCacheInfo(currentRoute)
  }

  // 添加事件监听器来处理标签关闭时的缓存清除
  window.addEventListener('vue-route-cache-changed', handleVueRouteCacheChanged)

  // 监听全局缓存更新事件
  window.addEventListener('global-cache-updated', handleGlobalCacheUpdated)

  // 如果是qiankun子应用，监听相关事件
  if (__POWERED_BY_QIANKUN__) {
    window.addEventListener('qiankun:beforeMount', handleQiankunBeforeMount)
    window.addEventListener('qiankun:beforeUnmount', handleQiankunBeforeUnmount)
    window.addEventListener('app-deactivated', handleAppDeactivated)
  }
})

onBeforeUnmount(() => {
  // 清理防抖定时器
  if (cacheUpdateTimer) {
    clearTimeout(cacheUpdateTimer)
  }

  // 清理所有事件监听器，使用命名函数引用确保正确移除
  window.removeEventListener(
    'vue-route-cache-changed',
    handleVueRouteCacheChanged
  )
  window.removeEventListener('global-cache-updated', handleGlobalCacheUpdated)
  window.removeEventListener('beforeunload', handleBeforeUnload)

  // 清理在qiankun生命周期中添加的事件监听器
  if (__POWERED_BY_QIANKUN__) {
    window.removeEventListener('qiankun:beforeMount', handleQiankunBeforeMount)
    window.removeEventListener(
      'qiankun:beforeUnmount',
      handleQiankunBeforeUnmount
    )
    window.removeEventListener('app-deactivated', handleAppDeactivated)
  }

  // 移除window上的全局函数，避免内存泄漏
  if (window.resetCache) {
    window.resetCache = undefined
  }

  console.log('组件卸载，清理事件监听器')
})

watch(
  () => router.currentRoute.value,
  (newRoute, oldRoute) => {
    onSearch()
    showThis()

    // 当路由变化时，确保新路由被添加到 keepAlive 缓存中
    if (newRoute && newRoute.name) {
      const limit =
        newRoute.path &&
        (newRoute.path.startsWith('/dms') || newRoute.path.startsWith('/ka'))
          ? cacheManager.getSubappAvailableSlots()
          : cacheManager.getMasterAvailableSlots()
      keepAliveStore.add(newRoute.name, Math.max(1, limit))
      // 使用防抖的缓存更新
      debouncedUpdateCacheInfo(newRoute)
    }

    // 更新当前路由引用
    nowRouter.value = newRoute
  },
  { deep: true }
)

// 添加一个全局的错误处理函数，防止在应用切换时可能出现的白屏问题
const handleError = (error) => {
  console.error('路由渲染错误:', error)
  // 可以在这里添加错误恢复逻辑，例如重新加载页面或显示错误提示
}

// 提供错误处理函数给子组件
provide('handleRouterError', handleError)
</script>

<style lang="less" scoped>
.splitpanes {
  :deep(.splitpanes__splitter) {
    width: 16px !important;
  }
  .scrollHeight {
    height: 100%;
    overflow: hidden;
  }
}
#cheryHeaderLogo {
  .logo-bar {
    position: relative;

    .logo {
      width: 172px;
      height: 46px;
      cursor: pointer;
    }
  }
}
.aminui-side-layout {
  position: relative;
  z-index: 10;
  padding-top: 12px;
  width: 100% !important;
  min-width: auto !important;
  max-width: none !important;
  height: 100%;
}
.aminui-side {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding-right: 2px;
  .adminui-side-scroll {
    flex: 1;
    scrollbar-gutter: stable;
    margin: 8px 0px 0 12px;
    overflow: hidden !important;
    &:hover {
      overflow: auto !important;
    }
    .ant-menu {
      width: calc(100% - 4px);
      border-inline-end: none;
      overflow: hidden;
    }
  }
  .searchBtn {
    display: flex;
    justify-content: center;
    margin: 1px 12px;
    height: 30px;
    cursor: pointer;
  }
}

.bottumBtn {
  border-top: 2px solid #f5f5f5;
  padding: 8px 0;
  cursor: pointer;
  .btn {
    margin-left: 24px;
    font-size: 16px;
  }
}

.main-content-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  #adminui-main {
    flex: 1;
    overflow-x: hidden;
    overflow-y: auto;
    margin: 0 16px 6px 0;
    position: relative;
  }
}

/* 添加过渡效果，使页面切换更平滑 */
:deep(.router-view-container) {
  position: absolute;
  width: 100%;
  transition: opacity 0.2s ease;
  backface-visibility: hidden;
}

/* 确保 keep-alive 组件内的内容在切换时不会闪烁 */
:deep(.keep-alive-container) {
  width: 100%;
  height: 100%;
  position: relative;
}

/* 优化子应用容器样式 */
#qiankun {
  width: 100%;
  height: 100%;
  position: relative;
  transition: opacity 0.3s ease;
}
</style>
