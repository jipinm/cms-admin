<template>
  <FilterSelect
    v-if="column.filter.type === 'select'"
    @filter="onFilter"
    :options="column.filter.options"
  ></FilterSelect>
  <FilterText v-else-if="column.filter.type === 'text'" @filter="onFilter"></FilterText>
</template>

<script setup>
  import FilterSelect from './FilterSelect.vue'
  import FilterText from './FilterText.vue'
  const emits = defineEmits(['filter'])
  defineProps({
    column: {
      type: Object,
      default: () => {}
    }
  })
  const onFilter = (query) => emits('filter', query)
</script>

<style lang="scss" scoped></style>
