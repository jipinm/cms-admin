<template>
  <div class="p-table-row p-table-header-row" :style="getStyle(state)">
    <template v-for="(stateItem, sItemIndex) in state.list" :key="stateItem.dataIndex">
      <HeaderCell
        :state="stateItem"
        :noFilter="noFilter"
        v-if="true"
        @sorterChange="(sorter) => emits('sorterChange', sorter)"
        @filter="(query) => emits('filter', query)"
      ></HeaderCell>
    </template>
  </div>
</template>

<script setup>
  import { computed } from 'vue'
  import { useInjectTable } from '../context/TableContext'

  import HeaderCell from './HeaderCell.vue'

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
