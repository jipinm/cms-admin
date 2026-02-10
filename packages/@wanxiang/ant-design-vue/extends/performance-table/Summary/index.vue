<template>
  <div class="p-table-summary">
    <div class="p-table__wrapper" ref="tableWrapperRef">
      <template v-for="state in finalColumnState" :key="state.fixed">
        <div :class="[`p-table__wrapper-${state.fixed}`]" :style="getWrapperStyle(state)" v-if="state.fixed !== 'right'">
          <SummaryRow :state="state"></SummaryRow>
        </div>
        <div :class="[`p-table__wrapper-${state.fixed}`]" :style="fixedWrapperStyle" v-else>
          <!-- {{bodyScrollbarSize.width}} -->
          <!-- {{ fixedWrapperStyle }} -->
          <!-- {{ fixedRightState.width }} -->
          <SummaryRow :state="state"></SummaryRow>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
  import { computed, onActivated, ref, unref } from 'vue'
  import { useInjectTable } from '../context/TableContext'

  import { useScroll } from '../hooks/useScroll'

  import SummaryRow from './SummaryRow'

  const { finalColumnState, tableKey, bodyScrollbarSize } = useInjectTable()
  const fixedRightState = computed(() => {
    return finalColumnState.value.filter((state) => state.fixed == 'right')[0]
  })

  const fixedWrapperStyle = computed(() => {
    return {
      width: `${fixedRightState.value.width + 1 + bodyScrollbarSize.value.width}px`
    }
  })

  const getWrapperStyle = (state) => {
    let width = state.width
    if (state.fixed === 'right') width += 1
    const _bodyScrollbarSize = unref(bodyScrollbarSize)
    return {
      width: `${width + (state.fixed === 'right' ? (_bodyScrollbarSize.width ?? 0) : 0)}px`
    }
  }

  const tableWrapperRef = ref()

  useScroll(
    tableKey,
    tableWrapperRef,
    ({ scrollLeft }) => {
      return { scrollLeft }
    },
    ({ scrollLeft }) => {
      tableWrapperRef.value.scrollTo(scrollLeft, 0)
    }
  )

  // onActivated(() => {
  //   useScroll(
  //     tableKey,
  //     tableWrapperRef,
  //     ({ scrollLeft }) => {
  //       return { scrollLeft }
  //     },
  //     ({ scrollLeft }) => {
  //       tableWrapperRef.value.scrollTo(scrollLeft, 0)
  //     }
  //   )
  // })
</script>
