<template>
  <div class="p-table-row p-table-header-row" :style="getStyle(state)">
    <template v-for="(stateItem, sItemIndex) in state.list" :key="stateItem.dataIndex">
      <SummaryCell
        :state="stateItem"
        v-if="true"
      ></SummaryCell>
    </template>
  </div>
</template>

<script setup>
  import { computed } from 'vue'
import { useInjectTable } from '../context/TableContext'

  // import { colPositionGroup } from '../hooks/useVirtual'

  import SummaryCell from './SummaryCell.vue'

  const props = defineProps({
    state: {
      type: Object,
      default: () => {}
    }
  })

  const { tableProps, tableKey, bodyScrollbarSize } = useInjectTable()

  // const colPosition = computed(() => colPositionGroup[tableKey] || {})

  const getStyle = (item) => {
    const headerCellHeight = tableProps['headerCellHeight'] || {}
    return {
      width: item.width + 'px',
      height: headerCellHeight + 'px'
    }
  }
</script>
