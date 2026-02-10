<template>
  <FormWithModal
    :title="state.id ? '修 改' : '新 增'"
    width="500px"
    :model="state"
    :rules="dataRules"
    v-model:open="visible"
    :formProps="{ labelCol: { style: { width: 'auto' } } }"
    @ok="handleOk"
  >
    <a-form-item class="mb-[12px]" label="分类名称" name="name" validateFirst>
      <a-input :maxlength="20" v-model:value="state.name" placeholder="请输入分类名称" allowClear />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="分类编码" name="slug" validateFirst>
      <a-input :maxlength="20" v-model:value="state.slug" placeholder="请输入分类编码" allowClear />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="分类描述" name="description" validateFirst>
      <a-textarea
        :maxlength="200"
        v-model:value="state.description"
        placeholder="请输入分类描述"
        allowClear
      />
    </a-form-item>
  </FormWithModal>
</template>

<script setup name="ArticleCategoryForm">
  import FormWithModal from '@/components/FormWithModal'
  import * as apis from '@/api/article'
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
    name: '',
    slug: '',
    description: ''
  })

  // 定义校验规则
  const dataRules = ref({
    name: [
      {
        required: true,
        message: '分类名称不能为空',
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
        message: '分类编码不能为空',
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
    ]
  })

  // 打开弹窗
  const openDialog = async (type, row) => {
    // 重置表单
    state.id = ''
    state.name = ''
    state.slug = ''
    state.description = ''

    visible.value = true
    if (type === 'edit') {
      state.id = row?.id
      await getArticleCategoryData(row?.id)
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
        await apis.updateArticleCategory(params.id, {
          name: params.name,
          slug: params.slug,
          description: params.description
        })
        useMessage().success('修改成功')
      } else {
        await apis.addArticleCategory({
          name: params.name,
          slug: params.slug,
          description: params.description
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

  /**
   * 获取文章分类数据
   * @param {number} id - 文章分类ID
   */
  const getArticleCategoryData = async (id) => {
    try {
      const { data } = await apis.getArticleCategoryDetail(id)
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
