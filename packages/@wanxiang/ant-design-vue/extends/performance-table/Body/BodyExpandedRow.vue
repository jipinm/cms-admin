<template>
  <div
    :class="['p-table-expandedrow p-table-body-expandedrow']"
    :style="{ ...style, width: `${isInsertPlacement ? width : 0}px`, height, ...extendStyle }"
    ref="expandedRowRef"
  >
    <template v-if="isInsertPlacement">
      <component :is="tableSlots.expandedRowRender" :record="row" :index="index" />
    </template>
  </div>
</template>

<script setup>
  import { onMounted, ref, computed, watch, nextTick, inject } from 'vue'
  const props = defineProps({
    state: {},
    rowState: {},
    row: {
      type: Object,
      default: () => {}
    },
    index: {
      type: Number,
      default: 0
    },
    rootRowIndex: {},
    rowKey: {},
    width: {
      type: Number,
      default: 0
    },
    style: {
      type: Object,
      default: () => ({})
    }
  })

  import { useInjectTable } from '../context/TableContext'

  const { tableSlots, tableProps, onRowStateChange } = useInjectTable()

  const rowPosition = inject('rowPosition')

  const height = ref(0)

  const extendStyle = ref({})

  const isInsertPlacement = computed(() => {
    return props.state.fixed === 'left'
  })

  watch(
    () => props.rowState,
    async (rowState) => {
      const { expandedRowStatus, expandedRowHeight } = rowState
      if (expandedRowStatus) {
        if (!expandedRowHeight) {
          if (!isInsertPlacement.value) return
          await nextTick()
          console.log(expandedRowStatus, expandedRowHeight)
          height.value = 'auto'
          extendStyle.value = {}
          await nextTick()
          const { height: oHeight } = expandedRowRef.value.getBoundingClientRect()

          // extendStyle.value = {
          // }
          onRowStateChange(props.rowState, {
            expandedRowHeight: oHeight
          })
          height.value = `${oHeight}px`
          void expandedRowRef.value.offsetHeight
        } else {
          height.value = `${expandedRowHeight}px`
        }
      }
    },
    {
      immediate: true,
      deep: true
    }
  )

  // const height = computed(()=>{
  //   const {expandedHeight,expandedRowStatus} = props.rowState
  //   return expandedRowStatus ?  expandedHeight || 'auto' : 0
  // })

  const expandedRowRef = ref()

  // onMounted(() => {
  //   console.log('BodyExpandedRow', props.row)
  //   // height.value = 'auto'
  //   const { height: rowHeight } = expandedRowRef.value.getBoundingClientRect()
  //   height.value = `${rowHeight}px`

  //   console.log('🚀 ~ onMounted ~ rowHeight:', rowHeight, expandedRowRef.value.offsetHeight)
  // })
</script>

<style lang="scss">
  .p-table-expandedrow {
    border-bottom: 1px solid var(--border-color);
    box-sizing: border-box;
    overflow: hidden;
  }
</style>
