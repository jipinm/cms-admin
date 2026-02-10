<template>
  <FormWithModal
    :title="form.id ? '修 改' : '新 增'"
    width="680px"
    ref="formRef"
    :model="form"
    :rules="dataRules"
    :formProps="{ labelCol: { style: { width: 'auto' } } }"
    v-model:open="visible"
    @ok="handleOk"
  >
    <a-row :gutter="16">
      <a-col :span="12">
        <a-form-item class="mb-[12px]" label="角色名称" name="name" validateFirst>
          <a-input v-model:value="form.name" :placeholder="'请输入'" allowClear />
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item class="mb-[12px]" label="角色标识" name="code" validateFirst>
          <a-input v-model:value="form.code" :disabled="form.id !== null" :placeholder="'请输入'" />
        </a-form-item>
      </a-col>
      <a-col :span="24">
        <a-form-item class="mb-[12px]" label="角色描述" name="description" validateFirst>
          <a-textarea
            v-model:value="form.description"
            :placeholder="'请输入'"
            auto-resize
            allowClear
          />
        </a-form-item>
      </a-col>
    </a-row>
  </FormWithModal>
</template>
<script setup name="systemMenuDialog">
  import FormWithModal from '@/components/FormWithModal'
  import { addObj, getObj, putObj } from '@/api/system/role'
  import { useMessage } from '@/hooks/message'
  import { rule } from '@/utils/validate'

  // 定义子组件向父组件传值/事件
  const emit = defineEmits(['refresh'])

  // 定义变量内容
  const visible = ref(false)
  const formRef = ref()

  // 定义需要的数据
  const form = reactive({
    id: null,
    name: '',
    code: '',
    description: ''
  })
  // 表单校验规则
  const dataRules = computed(() => {
    return {
      name: [
        {
          required: true,
          message: '角色名称不能为空',
          trigger: 'blur'
        },
        {
          min: 3,
          max: 20,
          message: '长度在 3 到 20 个字符',
          trigger: 'blur'
        }
      ],
      code: form.id
        ? undefined
        : [
            {
              required: true,
              message: '角色标识不能为空',
              trigger: 'blur'
            },
            {
              min: 3,
              max: 20,
              message: '长度在 3 到 20 个字符',
              trigger: 'blur'
            },
            {
              validator: rule.validatorCapital,
              trigger: 'blur'
            }
          ],
      description: [
        {
          required: true,
          max: 128,
          message: '长度在 128 个字符内',
          trigger: 'blur'
        }
      ]
    }
  })

  // 打开弹窗
  const openDialog = (id) => {
    visible.value = true
    if (id) {
      getObj(id).then((res) => {
        Object.assign(form, {
          ...res.data
        })
      })
    } else {
      form.id = null
    }
  }

  // 保存数据
  const handleOk = async (cb) => {
    try {
      form.id ? await putObj(form) : await addObj(form)
      useMessage().success(form.id ? '修改成功' : '添加成功')
      visible.value = false
      emit('refresh')
    } catch (err) {
      useMessage().error(err.msg)
    } finally {
      cb()
    }
  }

  // 暴露变量 只有暴漏出来的变量 父组件才能使用
  defineExpose({
    openDialog
  })
</script>
