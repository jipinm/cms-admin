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
        <div class="filter-content">
          <a-textarea
            v-model:value="va.filterText"
            placeholder="请输入内容，可批量查询"
            :ref="(el) => (va.focusRef = el)"
            :auto-size="{ minRows: 1, maxRows: 6 }"
            @hook:onMounted="fn.autofocus"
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
    // 经过转换的内容
    filterText: computed({
      // get: () => va.inputText.replace(/[\n;；,，\t]/g, '\n'),
      get: () => va.inputText,
      set: (val) => (va.inputText = val)
    }),
    // 用户输入的原始内容
    inputText: '',
    // 点击查询后，才能赋值给searchText
    searchText: '',
    btnActive: computed(() => !['', null, undefined].includes(va.searchText)),
    // queryValue为字符串数组
    queryValue: computed(() => va.searchText.split('\n').map(item => item.trim())),
    filterType: 'text'
  })

  const fn = reactive({
    handleSearch: () => {
      fn.shrink()
      va.searchText = va.inputText
      fn.query(() => fn.close())
    },
    // 去掉空行
    shrink: () => {
      va.inputText = va.filterText.replace(/^\s*\n/gm, '').replace(/\n$/g, '')
    },
    clear: () => {
      va.inputText = ''
      va.searchText = ''
    }
  })

  useFilterPopCommon(va, fn, emits)

</script>

<style scoped lang="less">
  @import url('./style/common.less');
</style>
