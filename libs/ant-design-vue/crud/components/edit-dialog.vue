<template>
  <Dialog
    :title="status === 'add' ? '新增' : '编辑'"
    v-model="visible"
    :class="`crud-edit-dialog`"
    append-to-body
    :before-close="hide"
    v-if="isDomRender"
    v-bind="$attrs"
  >
    <DynamicForm
      checkRules
      :columns="myColumns"
      v-model="state.row"
      ref="formRef"
      :form-type="status"
      :span="24"
      label-width="120px"
      :key="randomKey"
      v-bind="formAttrs"
    >
      <template v-for="item in crud.formSlot" #[item]="scope">
        <slot :name="item" v-bind="scope" :index="state.index"></slot>
      </template>
    </DynamicForm>
    <template #footer>
      <slot :row="state.row" :index="state.index" :done="done" name="footer" :type="status">
        <Button @click="handleCancel" :loading="loading" :disbabled="loading"> 取消 </Button>
        <Button
          type="primary"
          v-if="status === 'edit'"
          :loading="loading"
          :disbabled="loading"
          @click="handleUpdate"
          >修改
        </Button>
        <Button type="primary" v-else :loading="loading" :disbabled="loading" @click="handleSave"
          >保存
        </Button>
      </slot>
    </template>
  </Dialog>
</template>
<script setup>
import { computed, inject, nextTick, ref } from 'vue'

import Dialog from '../../feedback/dialog.vue'
import DynamicForm from '../../form/dynamic-form'
import Button from '../../basic/button'
import { useDialog } from '../../hook/dialog'

const props = defineProps({ columns: {}, formAttrs: {} })

const crud = inject('crud')

const { state, show: _show, hide: _hide, visible, isDomRender } = useDialog()

const status = computed(() => state.value.type)

const loading = ref(false)

const myColumns = computed(() => {
  const matchKey = status.value + 'Display'
  return props.columns
    .map((v) => {
      return {
        prop: v.prop,
        label: v.label,
        options: v.options,
        disabled: v.disabled || v[`${status.value}Disabled`],
        ...v.formItem
      }
    })
    .filter((column) => {
      return matchKey in column ? column[matchKey] : 'display' in column ? column.display : true
    })
    .map((column) => ({
      ...column,
      disabled: column[status.value + 'Disabled'] || column.disabled
    }))
})

const randomKey = ref()
const show = async (...args) => {
  await _show(...args)
  randomKey.value = Math.random()
  nextTick(() => {
    formRef.value.clearValidate()
  })
}

const hide = () => {
  _hide()
  state.value.row = {}
}

const handleCancel = () => {
  if (crud.beforeDialogClose) {
    crud.beforeDialogClose(hide, status.value)
  } else {
    hide()
  }
}
const done = (closeDialog) => {
  loading.value = false
  if (closeDialog) hide()
}
const formRef = ref(null)
const handleUpdate = async () => {
  await formRef.value.validate()
  loading.value = true
  const { row, index } = state.value
  await crud.emit(
    'row-update',
    row,
    index,
    () => done(true),
    () => done(false)
  )
}
const handleSave = async () => {
  await formRef.value.validate()
  loading.value = true
  const { row } = state.value
  crud.emit(
    'row-save',
    row,
    () => done(true),
    () => done(false)
  )
}

defineExpose({ show })

// const getComponentName = (name) => {
// 	const slots = crud.$slots
// 	return slots[`${name}Form`]
// }
</script>
