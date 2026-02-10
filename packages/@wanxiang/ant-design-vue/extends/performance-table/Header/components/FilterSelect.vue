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
        <!-- {{ va.options }} -->
        <!-- {{ va.filteredOptions }} -->
        <!-- {{ va.selectedKeys }} -->
          <!-- {{ va.btnLoading }} -->
            <!-- {{ props.options }} -->
        <div class="filter-content">
          <a-input v-model:value="va.searchText" placeholder="搜索选项" allow-clear :ref="(el) => va.focusRef = el"/>
          <div class="menu-container">
            <a-menu
              :selectedKeys="va.selectedKeys"
              :style="{ border: 'none' }"
              class="virtual-menu"
            >
              <a-checkbox
                v-model:checked="va.allSelected"
                :indeterminate="va.halfSelected"
                class="select-all-checkbox"
              >
                全选
              </a-checkbox>
              <a-divider style="margin: 4px 0" v-if="va.filteredOptions?.length > 0" />
              <!-- 不包含自定义组件，只适用于select类型，因为自定义组件中，item.value不一定是选项的值 -->
              <div class="menu-list">
                <template v-for="item in va.filteredOptions" :key="item.value">
                  <a-menu-item @click="fn.handleMenuClick(item.value, item.selected)">
                    <a-checkbox :checked="item.selected">
                      {{ item.label }}
                    </a-checkbox>
                  </a-menu-item>
                </template>
              </div>
            </a-menu>
          </div>
        </div>
        <div class="filter-footer">
          <a-button type="primary" size="small" @click="fn.handleSearch" :loading="va.btnLoading">筛选</a-button>
          <a-button size="small" @click="fn.handleReset" :loading="va.btnLoading">重置</a-button>
        </div>
      </div>
    </template>
  </a-dropdown>
</template>

<script setup>
  import { ref, computed, reactive, onMounted, onUnmounted, nextTick, watch } from 'vue'
  import { FilterFilled } from '@ant-design/icons-vue'
  import _ from 'lodash'
  import useFilterPopCommon from './use/useFilterPopCommon'

  const props = defineProps({
    options: {
      type: Array,
      default: () => [],
      required: true
    }
  })

  const emits = defineEmits(['filter'])

  const va = reactive({
    searchText: '',
    // 全选框状态
    allSelected: computed({
      get: () => va.options.every((item) => item.selected === true),
      set: (checked) => {
        if (checked) {
          // 全选，问题是只选择筛选出来的选项，还是选择所有的选项
          // 暂定选择所有选项
          va.options = va.options.map((item) => ({ ...item, selected: true }))
        } else {
          // 全不选
          va.options = va.options.map((item) => ({ ...item, selected: false }))
        }
      }
    }),
    halfSelected: computed(() => !va.allSelected && !va.unSelected),
    unSelected: computed(() => va.options.every((item) => item.selected === false)),
    // 组件内使用的options，需要有selected属性表示被选中
    options: [],
    selectedKeys: computed(() =>
      va.options.filter((item) => item.selected === true).map((item) => item.value)
    ),
    btnActive: computed(() => !va.unSelected),
    filteredOptions: computed({
      get: () => {
        if (['', undefined, null].includes(va.searchText)) return va.options
        return va.options.filter(
          (option) =>
            option.label.toLowerCase().includes(va.searchText.toLowerCase()) ||
            String(option.value).toLowerCase().includes(va.searchText.toLowerCase())
        )
      },
      set: (val) => {
        // 由于filteredOptions只是options的一部分，更新时需要部分更新，且只更新selected属性
        va.options = va.options.map((item) => {
          const selected = val.find((itemm) => itemm.value === item.value)?.selected
          return {
            ...item,
            selected: selected === undefined ? item.selected : selected
          }
        })
      }
    }),
    clickLock: false,
    filterType: 'select',
    queryValue: computed(() => va.options)
  })

  const fn = reactive({
    handleSearch: () => {
      fn.query(() => fn.close())
    },
    clear: () => {
      // 设置所有选项为未选中
      va.options = va.options.map((item) => ({ ...item, selected: false }))
      va.searchText = ''
    },
    checkLock: () => {
      if (va.clickLock) return Promise.reject('重复点击')
      va.clickLock = true
      setTimeout(() => va.clickLock = false)
      return Promise.resolve()
    },
    handleMenuClick: async (key, selected) => {
      // a-menu点击可能触发两次，因此需要锁
      await fn.checkLock()
      const option = va.options.find((item) => item.value === key)
      option.selected = !selected
    },
    loadOptions: (options) => {
      va.options = _.cloneDeep(options).map((item) => ({ ...item, selected: false }))
    }
  })

  useFilterPopCommon(va, fn, emits)

  watch(
    () => props.options,
    (newOptions) => {
      fn.loadOptions(newOptions)
    },
    { deep: true, immediate: true }
  )

</script>

<style scoped lang="less">
@import url('./style/common.less');
  .filter-dropdown {
    width: 250px;
  }

  .filter-content {
    display: flex;
    flex-direction: column;
  }

  .menu-container {
    // max-height: 300px;
    overflow: hidden;
  }

  .virtual-menu {
    padding: 0;
    border-radius: 0;
    :deep(.ant-menu-item) {
      height: 32px;
      line-height: 32px;
      margin: 0;
      // padding: 0 8px !important;
    }
  }

  .select-all-checkbox {
    padding: 5px 10px;
    width: 100%;
    font-weight: 500;
  }

  .filter-footer {
    > * {
      flex: 1;
      &:not(:last-child) {
        margin-right: 8px;
      }
    }
  }

  .menu-list {
    max-height: 200px;
    overflow: auto;
  }
</style>
