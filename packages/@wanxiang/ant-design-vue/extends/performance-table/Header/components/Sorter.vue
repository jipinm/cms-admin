<template>
  <div class="sorter-container">
    <button @click="toggleSort" class="sorter-button">
      <div class="icon-container">
        <CaretUpOutlined :class="['sort-icon', { active: sortState === 'asc' }]" />
      </div>
      <div class="icon-container">
        <CaretDownOutlined :class="['sort-icon', { active: sortState === 'desc' }]" />
      </div>
    </button>
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  import { CaretUpOutlined, CaretDownOutlined } from '@ant-design/icons-vue'

  const props = defineProps({
    sorter: {
      type: Object,
      default: null
    }
  })

  const sortState = ref('none') // none | asc | desc
  const emits = defineEmits(['sorterChange'])

  const toggleSort = () => {
    if (props.sorter === null) toggleSortBack()
    else toggleSortFront()
  }

  const toggleSortFront = () => {
    if (sortState.value === 'none') {
      sortState.value = 'asc'
      emits('sorterChange', { order: 'ascend', sorter: props.sorter })
    } else if (sortState.value === 'asc') {
      sortState.value = 'desc'
      emits('sorterChange', { order: 'descend', sorter: props.sorter })
    } else {
      sortState.value = 'none'
      emits('sorterChange', { order: 'none', sorter: props.sorter })
    }
  }
  const toggleSortBack = () => {
    if (sortState.value === 'none') {
      sortState.value = 'asc'
      emits('sorterChange', { order: 'ascend' })
    } else if (sortState.value === 'asc') {
      sortState.value = 'desc'
      emits('sorterChange', { order: 'descend' })
    } else {
      sortState.value = 'none'
      emits('sorterChange', { order: 'none' })
    }
  }
</script>

<style scoped>
  .sorter-container {
    display: inline-block;
  }

  .sorter-button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: none;
    background: none;
    cursor: pointer;
  }

  .icon-container {
    height: 10px;
    display: flex;
    align-items: center;
  }

  .sort-icon {
    color: #999;
    font-size: 10px;
    transition: color 0.3s;
  }

  .sort-icon.active {
    color: var(--primary-color);
  }
</style>
