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
    <a-form-item class="mb-[12px]" label="字典类型编码" name="dictType" validateFirst>
      <a-input
        v-model:value="state.dictType"
        placeholder="请输入字典类型编码"
        allowClear
        :disabled="!!state.id"
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="字典类型描述" name="description" validateFirst>
      <a-textarea
        :maxlength="255"
        v-model:value="state.description"
        placeholder="请输入字典类型描述"
        allowClear
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="系统标识" name="systemFlag" validateFirst>
      <a-radio-group v-model:value="state.systemFlag">
        <a-radio :value="0">业务字典</a-radio>
        <a-radio :value="1">系统字典</a-radio>
      </a-radio-group>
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

<script setup name="DictionaryTypeForm">
  import FormWithModal from '@/components/FormWithModal/index.vue'
  import * as apis from '@/api/dictionary'
  import * as siteApis from '@/api/admin/site'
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

  // 定义需要的数据
  const state = reactive({
    id: '',
    siteId: undefined,
    dictType: '',
    description: '',
    systemFlag: 0,
    remarks: ''
  })

  // 站点选项
  const siteOptions = ref([])

  // 定义校验规则
  const dataRules = ref({
    siteId: [
      {
        required: true,
        message: '请选择站点',
        trigger: 'change'
      }
    ],
    dictType: [
      {
        required: true,
        message: '请输入字典类型编码',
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
    remarks: [
      {
        max: 500,
        message: '长度最多支持500个字符',
        trigger: 'blur'
      }
    ]
  })

  // 获取站点列表
  const getSiteList = async () => {
    try {
      const { data } = await siteApis.getEnabledSites()
      siteOptions.value = data.map((site) => ({
        label: site.name,
        value: site.id
      }))
    } catch (err) {
      console.error(err)
    }
  }

  // 打开弹窗
  const openDialog = async (type, row) => {
    // 重置表单
    state.id = ''
    state.siteId = undefined
    state.dictType = ''
    state.description = ''
    state.systemFlag = 0
    state.remarks = ''

    visible.value = true

    // 获取站点列表
    await getSiteList()

    if (type === 'edit') {
      state.id = row?.id
      await getDictionaryTypeData(row?.id)
    }
  }

  // 保存数据
  const handleOk = async (cb) => {
    try {
      const params = {
        ...state,
        ...props.extraData
      }

      if (params.id) {
        await apis.updateDictionaryType(params.id, params)
        useMessage().success('修改成功')
      } else {
        await apis.addDictionaryType(params)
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
   * 获取字典类型数据
   * @param {number} id - 字典类型ID
   */
  const getDictionaryTypeData = async (id) => {
    try {
      const { data } = await apis.getDictionaryTypeDetail(id)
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
