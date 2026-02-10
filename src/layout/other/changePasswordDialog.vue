<template>
  <FormWithModal
    title="修改密码"
    class="change-password-dialog"
    width="360px"
    :model="passwordFormData"
    :rules="dataRules"
    :validateAtfirst="false"
    :modalProps="{ maskClosable: false, keyboard: false }"
    v-model:open="visible"
    @ok="handleOk"
  >
    <a-form-item label="" prop="password" validateFirst>
      <a-input-password
        v-model:value="passwordFormData.password"
        placeholder="请输入原密码"
        clearable
        show-password
        type="password"
      ></a-input-password>
    </a-form-item>
    <a-form-item label="" prop="newpassword1" validateFirst>
      <a-tooltip
        overlayClassName="change-password-dialog-tips"
        :open="tip_visible.newpassword1"
        placement="top"
        color="#fff"
        arrowPointAtCenter
        :overlayStyle="overlayStyle"
      >
        <template #title>
          <ul class="validate-tip">
            <li :class="tip_validate.newpassword1[0] ? 'pass' : ''">
              <CheckCircleFilled v-if="tip_validate.newpassword1[0]" /><CheckCircleOutlined
                v-else
              />请输入14-20个字符
            </li>
            <li :class="tip_validate.newpassword1[1] ? 'pass' : ''">
              <CheckCircleFilled v-if="tip_validate.newpassword1[1]" /><CheckCircleOutlined
                v-else
              />需同时包含数字、大小写英文字母以及特殊符号 (!@#$%&)
            </li>
          </ul>
        </template>
        <a-input-password
          v-model:value="passwordFormData.newpassword1"
          placeholder="请输入新密码"
          clearable
          type="password"
          show-password
          @blur="tip_visible.newpassword1 = false"
          @focus="tip_visible.newpassword1 = true"
          @change="handle_newpassword_input($event, 'newpassword1')"
        ></a-input-password>
      </a-tooltip>
    </a-form-item>
    <a-form-item label="" prop="newpassword2" validateFirst>
      <a-tooltip
        overlayClassName="change-password-dialog-tips"
        :open="tip_visible.newpassword2"
        placement="top"
        color="#fff"
        :overlayStyle="overlayStyle"
      >
        <template #title>
          <ul class="validate-tip">
            <li :class="tip_validate.newpassword2[0] ? 'pass' : ''">
              <CheckCircleFilled v-if="tip_validate.newpassword2[0]" /><CheckCircleOutlined
                v-else
              />请输入14-20个字符
            </li>
            <li :class="tip_validate.newpassword2[1] ? 'pass' : ''">
              <CheckCircleFilled v-if="tip_validate.newpassword2[1]" /><CheckCircleOutlined
                v-else
              />需同时包含数字、大小写英文字母以及特殊符号 (!@#$%&)
            </li>
          </ul>
        </template>
        <a-input-password
          v-model:value="passwordFormData.newpassword2"
          placeholder="请再次输入新密码"
          clearable
          show-password
          type="password"
          @blur="tip_visible.newpassword2 = false"
          @focus="tip_visible.newpassword2 = true"
          @change="handle_newpassword_input($event, 'newpassword2')"
        ></a-input-password>
      </a-tooltip>
    </a-form-item>
  </FormWithModal>
</template>
<script setup name="ChangePassordDialog">
import {CheckCircleFilled, CheckCircleOutlined} from '@ant-design/icons-vue'
import FormWithModal from '@/components/FormWithModal'
import {useMessage} from '@/hooks/message'
import {verifyPasswordStrength} from '@/utils/toolsValidate'
import {password} from '@/api/admin/user'
import {Session} from '@/utils/storage'

// 定义变量内容
  const visible = ref(false)
  const tip_visible = reactive({
    newpassword1: false,
    newpassword2: false
  })

  const tip_validate = reactive({
    newpassword1: [false, false],
    newpassword2: [false, false]
  })

  // 提交表单数据
  const passwordFormData = reactive({
    password: '',
    newpassword1: '',
    newpassword2: ''
  })

  let cache_username
  const overlayStyle = { maxWidth: 'none', width: '362px' }
  const validatorPassword2 = (rule, value, callback) => {
    if (value !== passwordFormData.newpassword1) {
      callback(new Error('两次输入密码不一致'))
    } else {
      callback()
    }
  }
  const validatorScore = (rule, value, callback) => {
    const score = verifyPasswordStrength(value)
    if (score < 3) {
      callback(new Error('需同时包含数字、大小写英文字母以及特殊符号(!@#$%&)'))
    } else {
      callback()
    }
  }
  // 定义校验规则
  const dataRules = ref({
    password: [
      {
        required: true,
        message: '密码不能为空',
        trigger: 'blur'
      }
    ],
    newpassword1: [
      {
        required: true,
        message: '新密码不能为空',
        trigger: 'blur'
      },
      {
        min: 14,
        max: 20,
        message: '用户密码长度必须介于 14 和 20 之间',
        trigger: 'blur'
      },
      {
        validator: validatorScore,
        trigger: 'blur'
      }
    ],
    newpassword2: [
      {
        required: true,
        message: '重复密码不能为空',
        trigger: 'blur'
      },
      {
        min: 14,
        max: 20,
        message: '用户密码长度必须介于 14 和 20 之间',
        trigger: 'blur'
      },
      {
        validator: validatorPassword2,
        trigger: 'blur'
      }
    ]
  })

  function handle_newpassword_input(event, field) {
    const value = event.target?.value ?? ''
    if (value && value.length >= 14 && value.length <= 20) {
      tip_validate[field][0] = true
    } else {
      tip_validate[field][0] = false
    }
    // const score = verifyPasswordStrength(value)
    const r =
      /^[a-zA-Z\d!@#$%&]+$/.test(value) &&
      /[a-z]/.test(value) &&
      /[A-Z]/.test(value) &&
      /\d/.test(value) &&
      /[!@#$%&]/.test(value)
    if (r) {
      tip_validate[field][1] = true
    } else {
      tip_validate[field][1] = false
    }
  }
  // 打开弹窗
  const openDialog = (username) => {
    visible.value = true
    cache_username = username
  }
  const hideDialog = () => {
    visible.value = false
  }

  // 提交
  const handleOk = async (cb) => {
    try {
      await password(passwordFormData)
      useMessage().success('修改成功，请重新登录')
      setTimeout(function () {
        Session.clear() // 清除浏览器全部临时缓存
        const from = encodeURIComponent(window.location.href)
        if ((import.meta.env.VITE_SSO_SIGNOUT_PROXY_PATH || '').indexOf('?') == -1) {
          // 去SSO登出页
          window.location.href = `${
            import.meta.env.VITE_SSO_SIGNOUT_PROXY_PATH
          }?is_signout=1&back=${from}`
        } else {
          window.location.href = `${
            import.meta.env.VITE_SSO_SIGNOUT_PROXY_PATH
          }&is_signout=1&back=${from}`
        }
      }, 2000)
    } catch (err) {
      useMessage().error(err.msg ?? err.message ?? err.error)
    } finally {
      cb()
    }
  }

  // 暴露变量
  defineExpose({
    openDialog,
    hideDialog
  })
</script>
<style lang="less">
  .change-password-dialog {
    // .ant-form-item,
    // .ant-form-item--default {
    //   margin-bottom: 16px;
    // }
    .ant-modal-title {
      padding-bottom: 10px;
    }
  }
  .change-password-dialog-tips {
    padding: 20px 24px;
    .validate-tip {
      font-size: 12px;
      color: #a8abb2;
      > li {
        position: relative;
        margin: 8px 0;
        padding-left: 20px;
      }
      .pass {
        color: #67c23a;
      }
      .anticon {
        font-size: 16px;
        position: absolute;
        left: 0;
        top: 0;
        margin-right: 3px;
      }
    }
  }
</style>
