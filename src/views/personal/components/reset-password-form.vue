<template>
  <a-form
    autocomplete="off"
    class="reset-password-form"
    validateTrigger="blur"
    :model="form"
    v-bind="layout"
    name="reset-password"
    :validate-messages="validateMessages"
    @finish="onFinish"
  >
    <a-form-item name="oldpassword" label="旧密码" :rules="[{ required: true }]">
      <a-input v-model:value="form.oldpassword" autoComplete="new-password" />
    </a-form-item>
    <a-form-item name="password" label="新密码" :rules="[{ required: true }]">
      <a-input v-model:value="form.password" autoComplete="new-password" />
    </a-form-item>
    <a-form-item name="retryPassword" label="确认密码" :rules="[{ required: true }]">
      <a-input v-model:value="form.retryPassword" autoComplete="new-password" />
    </a-form-item>
    <a-form-item :wrapper-col="{ offset: 4 }">
      <a-button type="primary" html-type="submit" :loading="loading.save">保存</a-button>
    </a-form-item>
  </a-form>
</template>
<script setup>
  import { reactive, toRaw } from 'vue'
  import { message } from 'ant-design-vue'
  import CryptoJS from 'crypto-js'
  import request from '@/utils/request'
  const layout = {
    labelCol: { span: 4 },
    wrapperCol: { span: 20 }
  }
  const validateMessages = {
    required: '必填'
  }
  const loading = reactive({
    save: false
  })
  const form = reactive({
    oldpassword: '',
    password: '',
    retryPassword: ''
  })
  const onFinish = async () => {
    const secretkey = CryptoJS.lib.WordArray.random(16).toString(CryptoJS.enc.Hex)
    const rowData = toRaw(form)
    const data = {
      secretkey,
      ...Object.keys(rowData).reduce((m, prop) => {
        m[prop] = CryptoJS.AES.encrypt(rowData[prop], secretkey).toString()
        return m
      }, {})
    }
    try {
      loading.save = true
      await request({ url: '/admin/users/baseinfo/updatepassword', method: 'put', data: data })
      message.success('密码修改成功,请重新登录')
      loading.save = false
    } catch (error) {
      loading.save = false
    }
  }
</script>
<style scoped>
  .reset-password-form {
    width: 600px;
  }
</style>
