<template>
  <div
    class="p-table-cell p-table-header-cell ant-table-thead"
    :style="style"
    ref="cellRef"
    :title="column.title"
  >
    <template v-if="column.dataIndex === ROW_SELECTION_KEY">
      <Selection group="header"></Selection>
    </template>
    <template v-else>
      <div class="p-table-cell__inner">
        <template v-if="column.key === 'PLUS'">
          <a-button type="default" shape="default" :icon="h(PlusOutlined)" @click="rowAdd" />
        </template>
        <template v-else>
          <span :className="showStar(column)"
            ><span v-if="showStar(column) === 'star'" style="color: red">* </span
            >{{ column.title }}</span
          >
        </template>
        <!-- {{ column.title }} -->
        <CopyOutlined
          @click="onCopy"
          class="icon-copy"
          v-if="
            ![...specialKeys, 'operations'].includes(column.dataIndex) && column.showCopy !== false
          "
        ></CopyOutlined>
      </div>
      <div class="column-btns">
        <template v-for="(btn, i) in [column.headerBtn?.()]">
          <div v-if="btn" class="column-btn" :key="i">
            <component
              :is="btn.component"
              v-bind="btn.attrs ? btn.attrs(column) : {}"
              v-on="btn.ons ? btn.ons(column) : {}"
              v-model:[btn.modelName]="btn.model"
              v-permission="btn.permission"
              class="column-header-btn"
            />
          </div>
        </template>
        <!-- 自定义组件有text和select类型，需要加filter对象，number类型不管自定义还是预设类型都只需要加filterType -->
        <!-- noFilter默认为true，column.noFilter默认为false -->
        <!-- 使用渲染函数而不是component，避免重复渲染 -->
        <renderFilter class="column-btn"></renderFilter>
        <div v-if="column.sorter === true" class="column-btn">
          <Sorter
            @sorterChange="
              (sorter) => emits('sorterChange', { ...sorter, field: column.dataIndex })
            "
          ></Sorter>
        </div>
        <div v-else-if="column.sorter" class="column-btn">
          <Sorter
            :sorter="column.sorter"
            @sorterChange="(sorter) => emits('sorterChange', sorter)"
          ></Sorter>
        </div>
      </div>
    </template>

    <DragHandle
      :state="state"
      :target="cellRef"
      :column="column"
      :key="column.dataIndex"
    ></DragHandle>
  </div>
</template>

<script setup>
  import { CopyOutlined } from '@ant-design/icons-vue'

  import DragHandle from './DragHandle.vue'

  import { useInjectTable } from '../context/TableContext'

  import { ROW_SELECTION_KEY, CELL_SEQ_KEY, specialKeys } from '../const'

  import Selection from '../Cell/Selection'
  import { computed, h, ref } from 'vue'
  import Sorter from './components/Sorter.vue'

  const props = defineProps({
    state: {
      type: Object,
      default: () => {}
    },
    noFilter: {
      type: Boolean,
      default: true
    }
  })

  const emits = defineEmits(['sorterChange', 'filter'])

  const cellRef = ref()
  const { tableProps, columnsMap, eventBus, tableSlots } = useInjectTable()

  const column = computed(() => {
    const { dataIndex } = props.state
    return columnsMap.value[dataIndex] || {}
  })

  const style = computed(() => {
    const { width, left } = props.state
    const headerCellHeight = tableProps['headerCellHeight'] || {}
    return {
      width: width + 'px',
      height: headerCellHeight + 'px',
      left: left + 'px',
      position: 'absolute'
    }
  })

  const onCopy = () => {
    eventBus.emit('onColumnAllSelectAndCopy', props.state)
  }

  const showStar = (column) => {
    if (column.rules && column.rules.length > 0) {
      return column.rules.findIndex((item) => item.required) !== -1 ? 'star' : ''
    }
    return ''
  }

  const renderFilter = () => {
    return h('div', {}, tableSlots.customFilterDropdown ? tableSlots.customFilterDropdown({column: column.value}) : null)
  }
</script>

<style lang="scss">
  .p-table-header-cell {
    justify-content: space-between;
    .p-table-cell__inner {
      // white-space: nowrap;
      // overflow: hidden;
      // text-overflow: ellipsis;
      display: flex;
      span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }
    .icon-copy {
      // display: flex;
      opacity: 0;
      // float: right;
      height: 14px;
      width: 14px;
      flex-shrink: 0;
      margin-top: 4px;
      transition: opacity 0.3s;
      margin-left: 6px;
    }
    .column-btns {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 2px;
    }
    &:hover {
      .icon-copy {
        opacity: 0.7;
      }
    }
  }
  .p-table .p-table-header .p-table-cell::after {
    top: 50% !important;
    height: 14px;
    transform: translateY(-50%);
  }
</style>
