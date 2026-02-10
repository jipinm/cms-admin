<template>
  <FormWithModal
    :title="state.id ? '修 改' : '新 增'"
    width="500px"
    :model="state"
    :rules="dataRules"
    v-model:open="visible"
    :formProps="{ labelCol: { style: { width: 'auto' } } }"
    :modalProps="{ maskClosable: false }"
    @ok="handleOk"
  >
    <a-form-item class="mb-[12px]" label="分类名称" name="name" validateFirst>
      <a-input :maxlength="20" v-model:value="state.name" placeholder="请输入分类名称" allowClear />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="分类编码" name="code" validateFirst>
      <a-input :maxlength="20" v-model:value="state.code" placeholder="请输入分类编码" allowClear />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="分类描述" name="description" validateFirst>
      <a-textarea
        :maxlength="200"
        v-model:value="state.description"
        placeholder="请输入分类描述"
        allowClear
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="状态" name="status" validateFirst>
      <a-radio-group
        v-model:value="state.status"
        :options="status_type"
        optionType="button"
        button-style="solid"
      >
      </a-radio-group>
    </a-form-item>
  </FormWithModal>
</template>

<script setup name="BannerPositionForm">
  import FormWithModal from '@/components/FormWithModal'
  import * as apis from '@/api/banner'
  import { useMessage } from '@/hooks/message'

  // 定义子组件向父组件传值/事件
  const emit = defineEmits(['refresh'])
  const status_type = [
    { label: '启用', value: 1 },
    { label: '停用', value: 0 }
  ]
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
    name: '',
    code: '',
    description: '',
    status: 1
  })

  // 定义校验规则
  const dataRules = ref({
    name: [
      {
        required: true,
        message: '位置名称不能为空',
        trigger: 'blur'
      },
      {
        max: 20,
        message: '长度最多支持20个字符',
        trigger: 'blur'
      }
    ],
    code: [
      {
        required: true,
        message: '位置编码不能为空',
        trigger: 'blur'
      },
      {
        max: 20,
        message: '长度最多支持20个字符',
        trigger: 'blur'
      }
    ],
    description: [
      {
        max: 200,
        message: '长度最多支持200个字符',
        trigger: 'blur'
      }
    ],
    status: [
      {
        required: true,
        message: '请选择状态',
        trigger: 'change'
      }
    ]
  })

  // 打开弹窗
  const openDialog = async (type, row) => {
    // 重置表单
    state.id = ''
    state.name = ''
    state.code = ''
    state.description = ''
    state.status = 1

    visible.value = true
    if (type === 'edit') {
      state.id = row?.id
      await getBannerPositionData(row?.id)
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
        await apis.updateBannerPosition(params.id, params)
        useMessage().success('修改成功')
      } else {
        await apis.addBannerPosition(params)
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
   * 获取banner位置数据
   * @param {number} id - banner位置ID
   */
  const getBannerPositionData = async (id) => {
    try {
      const { data } = await apis.getBannerPositionDetail(id)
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
