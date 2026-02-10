<template>
  <div class="p-table-header not-data-area" ref="tableHeaderRef">
    <div class="p-table__wrapper" ref="tableWrapperRef">
      <template v-for="state in finalColumnState" :key="state.fixed">
        <div
          :class="[
            `p-table__wrapper-${state.fixed}`,
            `${atLeft ? 'scroll-at-left' : ''}`
          ]"
          :style="getWrapperStyle(state)"
          v-if="state.fixed !== 'right'"
        >
          <HeaderRow
            :state="state"
            :noFilter="noFilter"
            @sorterChange="(sorter) => $emit('sorterChange', sorter)"
            @filter="(query) => $emit('filter', query)"
          ></HeaderRow>
        </div>
        <div
          :class="[`p-table__wrapper-${state.fixed}`, `${atRight ? 'scroll-at-right' : ''}`]"
          :style="fixedWrapperStyle"
          v-else
        >
          <!-- {{bodyScrollbarSize.width}} -->
          <!-- {{ fixedWrapperStyle }} -->
          <!-- {{ fixedRightState.width }} -->
          <HeaderRow
            :state="state"
            :noFilter="noFilter"
            @sorterChange="(sorter) => $emit('sorterChange', sorter)"
            @filter="(query) => $emit('filter', query)"
          ></HeaderRow>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
  import { computed, onActivated, ref, unref } from 'vue'
  import { useInjectTable } from '../context/TableContext'

  import { useScroll } from '../hooks/useScroll'
  import useShadowCalc from '../hooks/useShadowCalc'

  import HeaderRow from './HeaderRow'

  const props = defineProps({
    noFilter: {
      type: Boolean,
      default: true
    }
  })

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
  const tableHeaderRef = ref()

  const { scrollPos } = useScroll(
    tableKey,
    tableWrapperRef,
    ({ scrollLeft }) => {
      return { scrollLeft }
    },
    ({ scrollLeft }) => {
      tableWrapperRef.value.scrollTo(scrollLeft, 0)
    }
  )

  const { atLeft, atRight } = useShadowCalc(tableWrapperRef, scrollPos)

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
