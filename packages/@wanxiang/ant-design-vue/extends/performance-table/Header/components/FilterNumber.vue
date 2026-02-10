<template>
  <!-- 只适用于record里面的值为number或者能转为number的情况 -->
  <a-dropdown
    v-model:visible="va.open"
    placement="bottomRight"
    :trigger="'click'"
    :getPopupContainer="fn.getPopupContainer"
  >
    <a-button type="text" size="small" @click="fn.clickStop" class="filter-btn-outer">
      <FilterFilled :class="['filter-btn', va.btnActive ? 'active' : '']" />
    </a-button>
    <template #overlay>
      <div class="filter-dropdown" @click="(e) => e.stopPropagation()">
        <div class="filter-content">
          <a-input-number
            v-model:value="va.min"
            :ref="(el) => (va.focusRef = el)"
            :placeholder="'最小值'"
          />
          - <a-input-number v-model:value="va.max" :placeholder="'最大值'" />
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
    min: null,
    max: null,
    btnActive: computed(() => fn.notNull(va.min) || fn.notNull(va.max)),
    queryValue: computed(() => [va.min, va.max]),
    filterType: 'number'
  })

  const fn = reactive({
    handleSearch: () => {
      fn.query(() => fn.close())
    },
    notNull: (num) => !['', null, undefined].includes(num),
    clear: () => {
      va.min = null
      va.max = null
    }
  })

  useFilterPopCommon(va, fn, emits)
</script>

<style scoped lang="less">
  @import url('./style/common.less');
  .filter-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    > * {
      width: 110px;
    }
  }
  .filter-dropdown {
    width: 250px;
  }
  .filter-footer {
    > * {
      flex: 1;
      &:not(:last-child) {
        margin-right: 8px;
      }
    }
  }
</style>
