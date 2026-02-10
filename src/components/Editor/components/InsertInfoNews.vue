<template>
  <el-dialog
    title="插入资讯/动态"
    v-model="visible"
    v-if="isDomRender"
    append-to-body
    :before-close="handleCancel"
    v-bind="$attrs"
    width="50%"
    :close-on-click-modal="false"
  >
    <el-form ref="formRef" :rules="rules" :model="formData" label-width="auto">
      <el-form-item label="占位文案" prop="text">
        <el-input v-model.trim="formData.text" placeholder="请输入" maxlength="200"></el-input>
      </el-form-item>
      <el-form-item label="跳转" prop="id">
        <div class="flex w-full">
          <el-select
            v-model="formData.type"
            placeholder="请选择类型"
            @change="onChangeType"
            class="mr8"
            style="width: 200px !important"
          >
            <el-option
              v-for="item in typeList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>

          <el-select
            v-model="formData.id"
            filterable
            remote
            reserve-keyword
            :placeholder="placeholder"
            :remote-method="remoteMethod"
            :loading="loading"
          >
            <el-option
              style="width: 320px !important"
              v-for="item in list"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="handleCancel">取消</el-button>
      <el-button type="primary" @click="handleConfirm">确定</el-button>
    </template>
  </el-dialog>
</template>
<script setup name="InsertInfoNews">
import { useDialog } from '@/hooks/useDialog'
import { TYPE_INFO, TYPE_DYNAMIC } from '../constants'
import { getInfoListById } from '@/api/community/informationManage'
import { getDynamicListById } from '@/api/community/communityContent'
import { debounce } from 'lodash'

const emits = defineEmits(['confirm'])

const { show: _show, hide: _hide, visible, isDomRender } = useDialog()

const typeList = [
  { label: '资讯', value: TYPE_INFO },
  { label: '动态', value: TYPE_DYNAMIC }
]

const formRef = ref(null)
const loading = ref(false)
const list = ref([])
const formData = reactive({
  type: TYPE_INFO,
  id: '',
  text: ''
})

function _validateId(rule, value, callback) {
  if (!formData.id) return callback(new Error(placeholder.value))
  return callback()
}

const rules = reactive({
  text: [{ required: true, message: '请输入占位文案', trigger: 'blur' }],
  id: [{ required: true, validator: _validateId, trigger: 'change' }]
})

const isDynamic = computed(() => formData.type === TYPE_DYNAMIC)
const placeholder = computed(() => (isDynamic.value ? '请输入动态ID' : '请输入资讯ID'))

const remoteMethod = debounce((id) => {
  if (!id) return
  loading.value = true
  const queryApi = isDynamic.value ? getDynamicListById : getInfoListById
  const flag = isDynamic.value ? 'contentStatus' : 'shelveFlag'
  queryApi({
    id,
    [flag]: 1
  })
    .then((res) => {
      list.value = res.data?.map((item) => ({
        ...item,
        value: item.id,
        label: isDynamic.value ? item.detail : item.title
      }))
    })
    .catch(() => {
      clearList()
    })
    .finally(() => (loading.value = false))
}, 300)

function clearList() {
  list.value = []
}

function handleConfirm() {
  formRef.value.validate().then(() => {
    emits('confirm', formData)
    handleCancel()
  })
}

//变更类型
function onChangeType() {
  formData.id = null
  clearList()
  formRef.value.clearValidate()
}

function show() {
  _show && _show()
}

function handleCancel() {
  formRef.value.resetFields()
  clearList()
  _hide && _hide()
}

defineExpose({
  show
})
</script>
