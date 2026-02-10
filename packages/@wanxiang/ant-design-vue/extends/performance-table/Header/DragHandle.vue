<template>
  <div :class="['p-table-cell-drag-handle', { 'is-selected': isSelected }]" ref="handleRef"> </div>
</template>

<script setup>
  import { cloneDeep } from 'lodash-es'

  import { useInjectTable } from '../context/TableContext'

  import { getFixedIndex } from '../hooks/useColumns'
import { onMounted, onUnmounted, ref } from 'vue'

  const props = defineProps({
    state: {},
    column: {}
  })

  const { onColumnStatesChange, finalColumnState, tableEmits, eventBus } = useInjectTable()

  const handleRef = ref()

  const isSelected = ref(false)

  let startLeft = 0

  const onColumnStateChangeEvent = async (e) => {
    // requestAnimationFrame(() => {
    const currentLeft = e.clientX
    let diff = currentLeft - startLeft

    const { width, dataIndex, minWidth = 50, maxWidth = 600 } = props.state

    let lastWidth = width + diff

    if (width > maxWidth) lastWidth = maxWidth
    if (width < minWidth) lastWidth = minWidth

    diff = lastWidth - width

    const stateGroup = cloneDeep(finalColumnState.value[getFixedIndex(props.state)])

    stateGroup.width += diff

    const list = stateGroup.list

    const index = list.findIndex((item) => item.dataIndex === dataIndex)

    list[index].width = lastWidth

    for (let i = index + 1, l = list.length; i < l; i++) {
      const item = list[i]
      item.left += diff
    }
    await onColumnStatesChange(stateGroup, () => {
      startLeft = currentLeft
    })

    // tableEmits('resizeColumn', props.state.width, props.column, 'move')
  }

  const onMousedownEvent = (e) => {
    // 检查column的resizable
    if (props.column.resizable !== true) return
    if (e.target !== handleRef.value) return
    isSelected.value = true
    startLeft = e.clientX
  }
  const onMouseenterEvent = (e) => {
    if (props.column.resizable !== true) return
    e.target.setAttribute('style', 'cursor: col-resize')
  }
  const onMousemoveEvent = (e) => {
    if (!isSelected.value) return
    requestAnimationFrame(() => {
      onColumnStateChangeEvent(e)
    })
  }
  const onMouseupEvent = () => {
    if (!isSelected.value) return
    isSelected.value = false
    setTimeout(() => {
      startLeft = 0
    }, 100)
    tableEmits('resizeColumn', props.state.width, props.column, 'end')
  }

  // eventBus.on('table-resize-column-start', onMousedownEvent)
  // eventBus.on('table-resize-column-move', onMousemoveEvent)
  // eventBus.on('table-resize-column-end', onMouseupEvent)

  onMounted(() => {
    handleRef.value.addEventListener('mousedown', onMousedownEvent, {
      passive: true
    })
    handleRef.value.addEventListener('mouseenter', onMouseenterEvent, {
      passive: true
    })
    document.addEventListener('mousemove', onMousemoveEvent, {
      passive: true
    })
    document.addEventListener('mouseup', onMouseupEvent, {
      passive: true
    })
  })

  onUnmounted(() => {
    handleRef.value?.removeEventListener('mousedown', onMousedownEvent)
    handleRef.value?.removeEventListener('mouseenter', onMouseenterEvent)
    document.removeEventListener('mousemove', onMousemoveEvent)
    document.removeEventListener('mouseup', onMouseupEvent)
  })
</script>

<style lang="scss">
  .p-table-cell-drag-handle {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 10px;
    // cursor: col-resize;
    // background: var(--border-color);
    z-index: 2;

    // &.is-selected {
    //   background: #de2635;
    // }
  }
</style>
