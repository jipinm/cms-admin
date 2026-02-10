<template>
  <div class="list-container">
    <div ref="headerRef">
      <a-input-search
        v-if="props.showSearch"
        :placeholder="placeholder || '请输入'"
        v-model:value="state.searchKey"
        allowClear
        :disabled="state.loading"
        :maxlength="100"
        @search="getData"
      />
      <slot
        name="header"
        :data="state.list"
        :loading="state.loading"
        :searchKey="state.searchKey"
      />
    </div>
    <div :style="style"
      ><a-list v-bind="innerListProps">
        <template #renderItem="{ item }">
          <a-list-item>
            <template #actions
              ><slot
                name="actions"
                :loading="state.loading"
                :item="item"
                :searchKey="state.searchKey"
            /></template>
            <slot :item="item" :searchKey="state.searchKey">{{ item }}</slot>
          </a-list-item>
        </template>
      </a-list></div
    >
    <div ref="footerRef"
      ><slot name="footer" :data="state.list" :loading="state.loading" :searchKey="state.searchKey"
    /></div>
  </div>
</template>
<script name="ListWithQuery" setup>
  import { useMessage } from '@/hooks/message'

  const emit = defineEmits(['select'])

  const props = defineProps({
    /**
     * 输入框占位符。
     *
     * @default ''
     */
    placeholder: {
      type: String
      // default: '请输入'
    },
    listProps: {
      type: Object,
      default: () => ({})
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
    showSearch: {
      type: Boolean,
      default: true
    }
  })

  const headerRef = ref()
  const footerRef = ref()
  const style = ref()
  const state = reactive({
    searchKey: '',
    loading: false,
    list: []
  })

  const innerListProps = computed(() => {
    return {
      size: 'small',
      ...props.listProps,
      loading: state.loading,
      dataSource: state.list
    }
  })

  function getData() {
    if (props.query instanceof Function) {
      state.loading = true
      const result = props.query(props.showSearch ? state.searchKey : undefined)

      // 如果查询结果为 Promise 类型，则进行后续处理
      if (
        (typeof result === 'object' || typeof result === 'function') &&
        typeof result.then === 'function'
      ) {
        result
          .then(({ data }) => {
            state.list = data
            state.loading = false
          })
          .catch((err) => {
            useMessage().error(err.msg ?? err.message)
            state.loading = false
          })
      } else if (Array.isArray(result)) {
        state.list = result
        state.loading = false
      }
    }
  }
  onMounted(() => {
    getData()
    const headerHeight = headerRef.value ? headerRef.value.getBoundingClientRect().height : 0
    const footerHeight = footerRef.value ? footerRef.value.getBoundingClientRect().height : 0
    style.value = {
      height: `calc(100% - ${headerHeight + footerHeight}px)`,
      overflow: 'auto'
    }
  })

  defineExpose({
    refresh: getData
  })
</script>
<style scoped lang="less">
  .list-container {
    height: 100%;
    background: #fff;
  }
</style>
