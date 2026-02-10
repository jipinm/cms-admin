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
        <a-form-item class="mb-[12px]" label="昵称" name="nickname" validateFirst>
          <a-input v-model:value="form.nickname" :placeholder="'请输入'" allowClear />
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item class="mb-[12px]" label="手机号" name="phone" validateFirst>
          <a-input v-model:value="form.phone" :placeholder="'请输入'" />
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item class="mb-[12px]" label="用户名" name="username" validateFirst>
          <a-input v-model:value="form.username" :placeholder="'请输入'" allowClear />
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item class="mb-[12px]" label="邮箱" name="email" validateFirst>
          <a-input v-model:value="form.email" :placeholder="'请输入'" allowClear />
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item class="mb-[12px]" label="角色" name="roleIds" validateFirst>
          <a-select
            v-model:value="form.roleIds"
            :filter-option="false"
            showSearch
            :options="rolesList"
            :fieldNames="{ label: 'name', value: 'id' }"
            mode="multiple"
            :placeholder="'请选择'"
            @search="handleSearchRoles"
            allowClear
          />
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item class="mb-[12px]" label="站点" name="siteIds" validateFirst>
          <a-select
            v-model:value="form.siteIds"
            :options="siteList"
            :fieldNames="{ label: 'name', value: 'id' }"
            :placeholder="'请选择'"
            allowClear
          />
        </a-form-item>
      </a-col>
    </a-row>
  </FormWithModal>
</template>
<script setup name="systemMenuDialog">
  import FormWithModal from '@/components/FormWithModal'
  import { addObj, getUserById, putObj } from '@/api/system/platform'
  import { useMessage } from '@/hooks/message'
  import { pageList } from '@/api/system/role'
  import { listSites } from '@/api/admin/site'

  // 定义子组件向父组件传值/事件
  const emit = defineEmits(['refresh'])

  // 定义变量内容
  const visible = ref(false)
  const formRef = ref()
  const rolesList = ref([])
  const siteList = ref([])

  // 定义需要的数据
  const form = reactive({})
  // 表单校验规则
  const dataRules = computed(() => {
    return {
      nickname: [
        {
          required: true,
          message: '昵称不能为空',
          trigger: 'blur'
        },
        {
          min: 1,
          max: 20,
          message: '长度在 1 到 20 个字符',
          trigger: 'blur'
        }
      ],
      username: [
        {
          required: true,
          message: '用户名不能为空',
          trigger: 'blur'
        },
        {
          min: 3,
          max: 20,
          message: '长度在 3 到 20 个字符',
          trigger: 'blur'
        }
      ],
      roleIds: [
        {
          required: true,
          message: '角色不能为空',
          trigger: 'change'
        }
      ],
      siteIds: [
        {
          required: true,
          message: '站点不能为空',
          trigger: 'change'
        }
      ]
    }
  })
  // 重置表单数据
  const initData = {
    id: null,
    nickname: '',
    phone: '',
    username: '',
    email: '',
    roleIds: [],
    siteIds: []
  }

  // 打开弹窗
  const openDialog = (id) => {
    visible.value = true
    // 重置表单
    // Object.assign(form, initData)
    pageList({ size: 500, current: 1 }).then((res) => {
      rolesList.value = res.data?.items ?? []
    })
    listSites({ size: 500, current: 1 }).then((res) => {
      siteList.value = res.data?.items ?? []
    })

    if (id) {
      getUserById(id).then((res) => {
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
    // 确保 siteIds 是数组
    form.siteIds = Array.isArray(form.siteIds) ? form.siteIds : [form.siteIds]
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

  // 过滤搜索
  const handleSearchRoles = (val) => {
    pageList({ size: 500, current: 1, name: val }).then((res) => {
      rolesList.value = res.data?.items ?? []
    })
  }

  // 暴露变量 只有暴漏出来的变量 父组件才能使用
  defineExpose({
    openDialog
  })
</script>
