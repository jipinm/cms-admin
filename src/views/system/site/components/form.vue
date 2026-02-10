<template>
  <FormWithModal
    :title="state.menuId ? '修 改' : '新 增'"
    width="680px"
    :model="state"
    :rules="dataRules"
    v-model:open="visible"
    @ok="handleOk"
  >
    <a-form-item class="mb-[12px]" label="站点名称" name="name" validateFirst>
      <a-input :maxlength="100" v-model:value="state.name" :placeholder="'请输入名称'" allowClear />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="编码" name="code" validateFirst>
      <a-input :maxlength="50" v-model:value="state.code" />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="域名" name="domain" validateFirst>
      <a-input
        :maxlength="255"
        v-model:value="state.domain"
        :placeholder="'请输入域名'"
        allowClear
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="描述" name="description" validateFirst>
      <a-textarea
        :maxlength="1000"
        v-model:value="state.description"
        :placeholder="'请输入描述'"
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
<script setup name="TenantForm">
  import FormWithModal from '@/components/FormWithModal'
  import * as apis from '@/api/admin/site'
  import { useMessage } from '@/hooks/message'

  // 定义子组件向父组件传值/事件
  const emit = defineEmits(['refresh'])
  const status_type = [
    { label: '启用', value: 1 },
    { label: '停用', value: 0 }
  ]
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
    domain: '',
    status: 0
  })
  const visible = ref(false)

  //域名校验
  const validateDomain = (rule, value, callback) => {
    if (!value) {
      return Promise.reject(new Error('域名不能为空'))
    }
    if (value && !/^[a-zA-Z0-9][-a-zA-Z0-9]{0,62}(\.[a-zA-Z0-9][-a-zA-Z0-9]{0,62})+$/.test(value)) {
      // if (value && !/^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/.test(value)) {
      return Promise.reject(new Error('请输入正确的域名格式'))
    } else {
      return Promise.resolve()
    }
  }
  // 定义校验规则
  const dataRules = ref({
    name: [
      {
        required: true,
        message: '名称不能为空',
        trigger: 'blur'
      },
      {
        max: 100,
        message: '长度最多支持100个字符',
        trigger: 'blur'
      }
    ],
    code: [
      {
        required: true,
        message: '编码不能为空'
      }
    ],
    status: [
      {
        required: true,
        message: '请选择状态',
        trigger: 'change'
      }
    ],
    domain: [
      {
        required: true,
        validator: (rule, value) => {
          return validateDomain(rule, value)
        },
        trigger: 'blur'
      }
    ]
  })

  // 打开弹窗
  const openDialog = async (type, row) => {
    state.id = ''
    state.menuId = ''
    visible.value = true
    if (type == 'edit') {
      state.id = row?.id
      await getSiteData(row?.id)
    }
  }

  // 保存数据
  const handleOk = async (cb) => {
    // debugger
    try {
      const params = {
        ...state,
        ...props.extraData
      }
      params.id ? await apis.updateSite(params.id, params) : await apis.addSite(params)
      useMessage().success(state.id ? '修改成功' : '添加成功')
      visible.value = false
      emit('refresh')
    } catch (err) {
    } finally {
      cb()
    }
  }

  /**
   * 初始化表单数据。
   * @param {string} id - 部门 ID。
   */
  const getSiteData = async (id) => {
    const { data } = await apis.getSiteDetails(id)
    // debugger
    Object.assign(state, data)
  }

  // 暴露变量 只有暴漏出来的变量 父组件才能使用
  defineExpose({
    openDialog
  })
</script>
