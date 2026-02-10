<template>
  <FormWithModal
    :title="state.id ? '修 改' : '新 增'"
    width="500px"
    :model="state"
    :rules="dataRules"
    v-model:open="visible"
    @ok="handleOk"
  >
    <a-form-item class="mb-[12px]" label="标签名称" name="name" validateFirst>
      <a-input :maxlength="20" v-model:value="state.name" placeholder="请输入标签名称" allowClear />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="标签别名" name="slug" validateFirst>
      <a-input :maxlength="20" v-model:value="state.slug" placeholder="请输入标签别名" allowClear />
    </a-form-item>
  </FormWithModal>
</template>

<script setup name="TagForm">
  import { ref, reactive } from 'vue'
  import FormWithModal from '@/components/FormWithModal'
  import * as apis from '@/api/article'
  import { useMessage } from '@/hooks/message'

  const emit = defineEmits(['refresh'])
  const visible = ref(false)

  const props = defineProps({
    extraData: {
      type: Object,
      default: () => ({})
    }
  })

  const state = reactive({
    id: '',
    name: '',
    slug: ''
  })

  const dataRules = ref({
    name: [
      {
        required: true,
        message: '标签名称不能为空',
        trigger: 'blur'
      },
      {
        max: 20,
        message: '长度最多支持20个字符',
        trigger: 'blur'
      }
    ],
    slug: [
      {
        required: true,
        message: '标签别名不能为空',
        trigger: 'blur'
      },
      {
        max: 20,
        message: '长度最多支持20个字符',
        trigger: 'blur'
      }
    ]
  })

  const openDialog = async (type, row) => {
    state.id = ''
    state.name = ''
    state.slug = ''

    visible.value = true
    if (type === 'edit') {
      Object.assign(state, {
        id: row?.id,
        name: row?.name,
        slug: row?.slug
      })
    }
  }

  const handleOk = async (cb) => {
    try {
      const params = {
        ...state,
        ...props.extraData
      }

      if (params.id) {
        await apis.updateTag(params.id, {
          name: params.name,
          slug: params.slug
        })
        useMessage().success('修改成功')
      } else {
        await apis.addTag({
          name: params.name,
          slug: params.slug
        })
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

  defineExpose({
    openDialog
  })
</script>
