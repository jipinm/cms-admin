<template>
  <!-- {{ colState }} -->
  <ColumnSettingIcon @click="handleIconClick" v-if="!hideIcon"></ColumnSettingIcon>

  <FieldsConfig v-model:open="visible" :fields="columns" @save="handleSave" :colState="colState"/>
</template>
<script setup>
  import { onMounted, ref, watch } from 'vue'
  import ColumnSettingIcon from '../../icons/tableConfigIcon.vue'

  import FieldsConfig from '../../fields-config.vue'

  const props = defineProps({
    columns: {
      type: Array,
      default: () => []
    },
    tableKey: {
      type: String
    },
    hideIcon: {
      type: Boolean,
      default: false
    }
  })

  const emits = defineEmits(['init'])

  const colState = ref(JSON.parse(localStorage.getItem(props.tableKey) || '{}'))

  const visible = ref(false)
  const handleIconClick = () => {
    visible.value = true
  }
  const handleSave = (columns) => {
    visible.value = false
    const obj = columns.reduce((total, next, index) => {
      const { dataIndex, hidden, fieldStatue, fixed = false, width } = next
      total[dataIndex] = {
        dataIndex,
        fieldStatue,
        fixed,
        hidden,
        columnSortKey: index,
        width
      }
      return total
    }, {})
    colState.value = obj
    try {
      localStorage.setItem(props.tableKey, JSON.stringify(obj))
    } catch (e) {
      console.error(e)
      localStorage.setItem(props.tableKey, JSON.stringify(ref(obj)))
    }
  }

  watch(
    () => colState.value,
    () => {
      emits('init', colState.value)
    },
    {
      immediate: true
    }
  )

  onMounted(() => {})

  defineExpose({
    handleIconClick
  })
</script>
