<template>
  <div :class="['head-container', treeProps?.class]">
    <a-spin :spinning="state.localLoading">
      <a-space class="w-full">
        <a-input-search
          v-model:value="searchName"
          maxlength="100"
          :placeholder="placeholder"
          allowClear
          @search="handleSearch"
        />
        <a-dropdown :hide-on-click="false" v-if="showExpand">
          <MoreOutlined />
          <template #overlay>
            <a-menu>
              <a-menu-item @click="toggleRowExpansionAll(isExpand ? false : true)">
                {{ isExpand ? '折叠' : '展开' }}
              </a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </a-space>
      <a-tree v-bind="treeProps">
        <template v-for="slot in Object.keys($slots)" v-slot:[slot]>
          <slot :name="slot" />
        </template>
      </a-tree>
    </a-spin>
  </div>
</template>
<script setup name="query-tree">
  import { MoreOutlined } from '@ant-design/icons-vue'
  import { useAttrs } from 'vue'
  import { useMessage } from '@/hooks/message'

  defineOptions({
    inheritAttrs: false
  })
  const attrs = useAttrs()

  const props = defineProps({
    /**
     * 是否有关键词才查询。
     *
     * @default ''
     */
    manualTrigger: {
      type: Boolean,
      default: false
    },
    /**
     * 输入框占位符。
     *
     * @default ''
     */
    placeholder: {
      type: String,
      default: ''
    },
    /**
     * 是否懒加载。
     *
     * @default false
     */
    lazy: {
      type: Boolean,
      default: false
    },
    /**
     * 查询函数，必须返回 Promise 类型数据。
     */
    query: {
      type: Function,
      required: true
    },
    /**
     * 是否显示折叠控制
     */
    showExpand: {
      type: Boolean,
      default: false
    }
  })
  const state = reactive({
    List: [],
    // 树形结构列表数据
    localLoading: false // 是否加载中
  })
  const searchName = ref() // 查询关键字
  const isExpand = ref(true) // 是否展开所有节点
  const expandedKeys = ref([]) // 展开的节点

  const buttonClass = computed(() => {
    return [
      '!h-[20px]',
      'reset-margin',
      '!text-gray-500',
      'dark:!text-white',
      'dark:hover:!text-primary'
    ]
  })
  const treeProps = computed(() => {
    const p = { blockNode: true, ...attrs }
    if (props.query) {
      p.treeData = state.List
    }
    if (props.showExpand) {
      p.expandedKeys = expandedKeys.value
    }
    if (props.lazy) {
      p.loadData = loadData
    }
    return p
  })
  function handleSearch() {
    if (props.lazy) {
      loadData()
    } else {
      getdeptTree()
    }
  }
  /**
   * 获取部门树形结构数据。
   */
  function loadData(node) {
    if (props.manualTrigger && !searchName.value) {
      state.List = []
      return
    }
    if (props.query instanceof Function) {
      // 调用传入的查询函数，并将查询关键字作为参数传入
      const result = props.query(unref(searchName), node)

      // 如果查询结果为 Promise 类型，则进行后续处理
      if (
        (typeof result === 'object' || typeof result === 'function') &&
        typeof result.then === 'function'
      ) {
        return result
          .then(({ data }) => {
            if (node) {
              node.dataRef.children = data
              state.List = [...state.List]
            } else {
              state.List = data
            }
          })
          .catch((err) => {
            useMessage().error(err.msg)
          })
      }
    }
  }
  /**
   * 获取部门树形结构数据。
   */
  function getdeptTree() {
    if (props.manualTrigger && !searchName.value) {
      state.List = []
      return
    }
    if (props.query instanceof Function) {
      state.localLoading = true

      // 调用传入的查询函数，并将查询关键字作为参数传入
      const result = props.query(unref(searchName))

      // 如果查询结果为 Promise 类型，则进行后续处理
      if (
        (typeof result === 'object' || typeof result === 'function') &&
        typeof result.then === 'function'
      ) {
        result
          .then((r) => {
            state.List = r
            state.localLoading = false
          })
          .catch((err) => {
            useMessage().error(err.msg)
            state.localLoading = false
          })
      }
    }
  }

  /**
   * 切换所有节点的展开/收起状态。
   *
   * @param status 目标状态，true 为展开，false 为收起。
   */
  let cacheExpande
  const toggleRowExpansionAll = (status) => {
    isExpand.value = status
    if (status) {
      cacheExpande = expandedKeys.value
      expandedKeys.value = []
    } else {
      expandedKeys.value = cacheExpande
    }
  }
  onMounted(() => {
    if (props.lazy) {
      loadData()
    } else {
      getdeptTree()
    }
  })

  // 方便父组件调用刷新树方法
  defineExpose({
    getdeptTree
  })
</script>

<style lang="less" scoped>
  .head-container {
    height: 100%;
    &-header {
      display: flex;
      align-items: center;
      &-input {
        width: 98%;
      }
      &-dropdown {
        flex: 1;
        margin-left: 5%;
      }
    }
  }
</style>
