<template>
  <div class="adminui-topbar">
    <div class="left-panel">
      <a-breadcrumb>
        <template v-for="item in breadList" :key="item.title">
          <a-breadcrumb-item
            v-if="item.path != '/' && !item.meta.hiddenBreadcrumb"
            :key="item.meta.title"
          >
            {{ item.meta.title }}
          </a-breadcrumb-item>
        </template>
      </a-breadcrumb>
    </div>
    <div class="center-panel"></div>
    <div class="right-panel">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { useRouter } from 'vue-router'
  const router = useRouter()

  const breadList = ref([])

  const getBreadcrumb = () => {
    const matched = router.currentRoute.value.matched
    breadList.value = matched
  }

  // 监听当前路由
  watch(
    () => router.currentRoute.value,
    () => {
      getBreadcrumb()
    },
    { immediate: true }
  )
</script>

<style lang="less" scoped>
  .adminui-topbar {
    margin: 4px 16px 4px 0;

    :deep(.ant-breadcrumb-link) {
      font-size: 12px;
      line-height: 20px;
      color: rgba(0, 0, 0, 0.65);
    }

    :deep(li:last-child .ant-breadcrumb-link) {
      color: rgba(0, 0, 0, 0.88);
    }

    :deep(.ant-breadcrumb-separator) {
      font-size: 12px;
      line-height: 20px;
    }
  }
</style>
