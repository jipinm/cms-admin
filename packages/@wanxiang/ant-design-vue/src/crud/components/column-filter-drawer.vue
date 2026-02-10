<template>
  <a-drawer v-model:open="visible" title="列显隐">
    <ATable
      :data-source="data"
      :columns="_columns"
      ref="tableRef"
      :pagination="false"
      class="table"
      bordered
    >
      <template #headerCell="{ column }">
        {{ column.label }}
      </template>

      <template #bodyCell="{ column, record }">
        <template v-if="column.prop === 'label'">
          {{ record.label }}
        </template>
        <template v-else>
          <el-checkbox @change="handleChange" v-model="record.cell[column.prop]"></el-checkbox>
        </template>
      </template>
    </ATable>

    <!-- <a-table border :data="data">
      <template v-for="column in _columns" :key="column.prop">
        <el-table-column :label="column.label" :prop="column.prop">
          <template #default="{ row }">
            <template v-if="column.prop === 'label'">
              {{ row.label }}
            </template>
            <template v-else>
              <el-checkbox @change="handleChange" v-model="row.cell[column.prop]"></el-checkbox>
            </template>
          </template>
        </el-table-column>
      </template>
    </a-table> -->
  </a-drawer>
</template>
<script setup name="ColumnFilterDrawer">
import { ref, inject } from 'vue'
const crud = inject('crud')
const visible = ref(false)

const emits = defineEmits(['change'])
const data = ref([])

const _columns = ref([
  { label: '列名', prop: 'label', fixed: true },
  { label: '隐藏', prop: 'hide' },
  { label: '固定', prop: 'fixed' }
])

function handleChange() {
  emits('change')
}

function init() {
  data.value = crud.columns?.filter((v) => {
    if (!Object.keys(v).includes('cell')) {
      v.cell = {}
    }
    return !v.display
  })
}

function handleShow() {
  visible.value = true
  init()
}

const getModel = (row, prop) => {
  if (!row?.cell) {
    row.cell[prop] = undefined
  }
  return row.cell[prop]
}

defineExpose({
  handleShow
})
</script>
