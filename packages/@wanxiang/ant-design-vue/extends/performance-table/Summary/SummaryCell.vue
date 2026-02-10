<template>
  <div class="p-table-cell p-table-header-cell ant-table-thead" :style="style" ref="cellRef" :title="column.title">
    <template v-if="column.dataIndex === ROW_SELECTION_KEY">
       <div class="p-table-summary-start"></div>
    </template>
    <template v-else>
      <template v-for="(btn, i) in [column.summary?.()]">
        <div v-if="btn" class="column-summary" :key="i">
          <component
            :is="btn.component"
            v-bind="btn.attrs ? btn.attrs(column) : {}"
            v-on="btn.ons ? btn.ons(column) : {}"
            v-model:[btn.modelName]="btn.model"
            v-permission="btn.permission"
            class="column-summary-item"
          />
        </div>
      </template>
    </template>
  </div>
</template>

<script setup>
  import { CopyOutlined } from '@ant-design/icons-vue'

  import { useInjectTable } from '../context/TableContext'

  import { ROW_SELECTION_KEY, CELL_SEQ_KEY, specialKeys } from '../const'

  import Selection from '../Cell/Selection'
import { computed, ref } from 'vue'

  const props = defineProps({
    state: {
      type: Object,
      default: () => {}
    }
  })

  const cellRef = ref()
  const { tableProps, columnsMap, eventBus } = useInjectTable()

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
</script>

<style lang="scss">
  .p-table-header-cell {
    justify-content: space-between;
    .p-table-cell__inner {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .icon-copy {
      opacity: 0;
      float: right;
      margin-top: 4px;
      transition: opacity 0.3s;
      margin-left: 6px;
    }
    .column-btn {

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
