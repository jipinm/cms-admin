<template>
  <a-dropdown
    v-model:visible="va.open"
    placement="bottomRight"
    :trigger="'click'"
    :getPopupContainer="fn.getPopupContainer"
  >
    <a-button type="text" size="small" @click="fn.clickStop" class="filter-btn-outer">
      <FilterFilled :class="['filter-btn', va.btnActive ? 'active' : '']"/>
    </a-button>
    <template #overlay>
      <div class="filter-dropdown" @click="(e) => e.stopPropagation()">
        <!-- {{ va.timestampRange }} -->
          <!-- {{ va.timeRange }} -->
        <div class="filter-content">
          <a-range-picker
            :show-time="{ format: 'HH:mm' }"
            format="YYYY-MM-DD HH:mm"
            :placeholder="['开始时间', '结束时间']"
            :popupClassName="'table-time-filter-dropdown'"
            :ref="(el) => va.focusRef = el"
            v-model:value="va.timeRange"
          />
        </div>
        <div class="filter-footer">
          <a-button type="primary" size="small" @click="fn.handleSearch" :loading="va.btnLoading"
            >筛选</a-button
          >
          <a-button size="small" @click="fn.handleReset" :loading="va.btnLoading">重置</a-button>
        </div>
      </div>
    </template>
  </a-dropdown>
</template>

<script setup>
  import { ref, computed, reactive, onMounted, onUnmounted, nextTick, watch } from 'vue'
  import { FilterFilled } from '@ant-design/icons-vue'
  import useFilterPopCommon from './use/useFilterPopCommon'

  const emits = defineEmits('filter')
  const va = reactive({
    // dayjs[]
    timeRange: null,
    // timestampRange: 时间戳数组
    timestampRange: computed(() => {
      if (!va.timeRange || va.timeRange.length < 2) return [-Infinity, Infinity]
      else return va.timeRange.reduce((pre, cur) => pre.concat([cur.valueOf()]), [])
    }),
    btnActive: computed(() => ![null, undefined, []].includes(va.timeRange)),
    queryValue: computed(() => va.timestampRange),
    filterType: 'time'
  })

  const fn = reactive({
    handleSearch: () => {
      fn.query(() => fn.close())
    },
    clear: () => {
      va.timeRange = null
    }
  })

  useFilterPopCommon(va, fn, emits)

  // 点击外侧要关闭弹窗，rangepick需要阻止dropdown里面的点击事件传播
  onMounted(() => {
    window.removeEventListener('click', fn.close)
    window.addEventListener('click', fn.close)
    document
      .querySelector('.table-time-filter-dropdown')
      ?.removeEventListener('click', fn.clickStop)
    document.querySelector('.table-time-filter-dropdown')?.addEventListener('click', fn.clickStop)
  })
  onUnmounted(() => {
    window.removeEventListener('click', fn.close)
    document
      .querySelector('.table-time-filter-dropdown')
      ?.removeEventListener('click', fn.clickStop)
  })
</script>

<style scoped lang="less">
@import url('./style/common.less');
  .filter-dropdown {
    width: 350px;
  }
  .filter-footer {
    justify-content: flex-end;
    gap: 8px;
  }
</style>
