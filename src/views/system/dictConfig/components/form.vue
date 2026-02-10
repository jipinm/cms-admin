<template>
  <FormWithModal
    :title="state.id ? '修 改' : '新 增'"
    width="600px"
    :model="state"
    :rules="dataRules"
    v-model:open="visible"
    :formProps="{ labelCol: { style: { width: 'auto' } } }"
    :modalProps="{ maskClosable: false }"
    @ok="handleOk"
  >
    <a-form-item class="mb-[12px]" label="字典类型" name="dictType" validateFirst>
      <a-select
        v-model:value="state.dictType"
        placeholder="请选择字典类型"
        allowClear
        :options="dictTypeOptions"
        :disabled="!!state.id"
        @change="handleDictTypeChange"
        :fieldNames="{ label: 'dictType', value: 'dictType' }"
      >
        <template #option="{ dictType, description }">
          <div class="flex items-center gap-1">
            <div>{{ dictType }}</div>
            <div class="text-xs text-gray-500">{{ description }}</div>
          </div>
        </template>
      </a-select>
    </a-form-item>
    <a-form-item class="mb-[12px]" label="字典标签" name="label" validateFirst>
      <a-input
        v-model:value="state.label"
        placeholder="请输入字典标签"
        allowClear
        :disabled="!!state.id"
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="字典值" name="value" validateFirst>
      <a-input v-model:value="state.value" placeholder="请输入字典值" allowClear />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="描述" name="description" validateFirst>
      <a-textarea
        :maxlength="255"
        v-model:value="state.description"
        placeholder="请输入描述"
        allowClear
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="排序号" name="sortOrder" validateFirst>
      <a-input-number
        v-model:value="state.sortOrder"
        placeholder="请输入排序号"
        :min="0"
        style="width: 100%"
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="备注" name="remarks" validateFirst>
      <a-textarea
        :maxlength="500"
        v-model:value="state.remarks"
        placeholder="请输入备注"
        allowClear
      />
    </a-form-item>
  </FormWithModal>
</template>

<script setup name="DictionaryItemForm">
  import FormWithModal from '@/components/FormWithModal/index.vue'
  import * as apis from '@/api/dictionary'
  import { useMessage } from '@/hooks/message'

  // 定义子组件向父组件传值/事件
  const emit = defineEmits(['refresh'])
  const visible = ref(false)

  const props = defineProps({
    extraData: {
      type: Object,
      default: () => ({})
    }
  })

  // 字典类型选项
  const dictTypeOptions = ref([])

  // 定义需要的数据
  const state = reactive({
    id: '',
    dictId: undefined,
    label: '',
    value: '',
    dictType: '',
    description: '',
    sortOrder: 0,
    remarks: ''
  })

  // 定义校验规则
  const dataRules = ref({
    dictType: [
      {
        required: true,
        message: '请选择字典类型',
        trigger: 'change'
      }
    ],
    label: [
      {
        required: true,
        message: '请输入字典标签',
        trigger: 'blur'
      },
      {
        max: 200,
        message: '长度最多支持200个字符',
        trigger: 'blur'
      }
    ],
    value: [
      {
        required: true,
        message: '请输入字典值',
        trigger: 'blur'
      },
      {
        max: 200,
        message: '长度最多支持200个字符',
        trigger: 'blur'
      }
    ],
    description: [
      {
        max: 255,
        message: '长度最多支持255个字符',
        trigger: 'blur'
      }
    ],
    sortOrder: [
      {
        type: 'number',
        min: 0,
        message: '排序号必须大于等于0',
        trigger: 'blur'
      }
    ],
    remarks: [
      {
        max: 500,
        message: '长度最多支持500个字符',
        trigger: 'blur'
      }
    ]
  })

  // 存储完整的字典类型数据
  const dictTypeData = ref([])

  // 获取字典类型列表
  const getDictTypeList = async () => {
    try {
      const { data } = await apis.getDictionaryTypeList({})
      dictTypeData.value = data
      dictTypeOptions.value = data
    } catch (err) {
      console.error('获取字典类型列表失败:', err)
    }
  }

  // 根据dictType获取dictId
  const getDictIdByDictType = (dictType) => {
    const matchedType = dictTypeData.value.find((item) => item.dictType === dictType)
    return matchedType ? matchedType.id : null
  }

  // 字典类型变化处理
  const handleDictTypeChange = (value) => {
    state.dictType = value
  }

  // 打开弹窗
  const openDialog = async (type, row, selectedDictType) => {
    // 重置表单
    state.id = ''
    state.dictId = undefined
    state.label = ''
    state.value = ''
    state.dictType = selectedDictType || ''
    state.description = ''
    state.sortOrder = 0
    state.remarks = ''

    visible.value = true

    // 加载字典类型列表
    await getDictTypeList()

    if (type === 'edit') {
      state.id = row?.id
      await getDictionaryItemData(row?.id)
    }
  }

  // 保存数据
  const handleOk = async (cb) => {
    try {
      // 根据dictType获取dictId
      const dictId = getDictIdByDictType(state.dictType)

      const params = {
        dictId,
        label: state.label,
        value: state.value,
        description: state.description,
        sortOrder: state.sortOrder,
        remarks: state.remarks,
        ...props.extraData
      }

      if (state.id) {
        await apis.updateDictionaryItem(state.id, params)
        useMessage().success('修改成功')
      } else {
        await apis.addDictionaryItem(params)
        useMessage().success('添加成功')
      }
      visible.value = false
      emit('refresh')
    } catch (err) {
      console.error(err)
    } finally {
      cb()
    }
  }

  /**
   * 获取字典项数据
   * @param {number} id - 字典项ID
   */
  const getDictionaryItemData = async (id) => {
    try {
      const { data } = await apis.getDictionaryItemDetail(id)
      Object.assign(state, data)
    } catch (err) {
      console.error(err)
    }
  }

  // 暴露变量 只有暴漏出来的变量 父组件才能使用
  defineExpose({
    openDialog
  })
</script>

<style scoped></style>
