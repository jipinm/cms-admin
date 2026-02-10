<template>
  <a-form
    :model="state.ruleForm"
    :rules="loginRules"
    class="text-left"
    ref="loginFormRef"
    size="large"
  >
    <a-form-item name="username">
      <a-input
        placeholder="请输入用户名"
        autocomplete="off"
        clearable
        text
        v-model:value="state.ruleForm.username"
      >
        <template #prefix>
          <UserOutlined />
        </template>
      </a-input>
    </a-form-item>
    <a-form-item name="password">
      <a-input-password
        placeholder="请输入密码"
        :type="state.isShowPassword ? 'text' : 'password'"
        autocomplete="off"
        v-model:value="state.ruleForm.password"
        @pressEnter="handleVerify"
      >
        <template #prefix>
          <LockOutlined />
        </template>
      </a-input-password>
    </a-form-item>
    <a-form-item name="code" v-if="verifyImageEnable">
      <a-row>
        <a-col :span="15">
          <a-input
            :placeholder="'请输入验证码'"
            autocomplete="off"
            clearable
            maxlength="4"
            text
            v-model:value="state.ruleForm.code"
          >
            <template #prefix>
              <FontColorsOutlined />
            </template>
          </a-input>
        </a-col>
        <a-col :span="1"></a-col>
        <a-col :span="8">
          <img :src="imgSrc" @click="getVerifyImageCode" />
        </a-col>
      </a-row>
    </a-form-item>
    <a-form-item class="mt-4">
      <a-button :loading="loading" @click="handleVerify" class="w-full" type="primary">
        <span class="tracking-wide font-semibold">{{ '登 录' }}</span>
      </a-button>
    </a-form-item>

    <!-- <div class="relative flex items-center justify-between">
      <div class="text-sm ml-auto">
        <a
          @click="emit('change', LoginTypeEnum.MOBILE)"
          class="text-primary hover:text-blue-600"
          href="#"
          >验证码登录</a
        >
        <a
          @click="emit('change', LoginTypeEnum.REGISTER)"
          class="ml-2 text-primary hover:text-blue-600"
          href="#"
          v-if="autoRegisterEnable"
          >注册账号</a
        >
      </div>
    </div> -->
  </a-form>
  <Verify
    :captchaType="'blockPuzzle'"
    :imgSize="{ width: '330px', height: '155px' }"
    :mode="'pop'"
    @success="verifySuccess"
    ref="verifyref"
    v-if="verifyEnable"
  />
</template>
<script setup name="password">
  import { defineAsyncComponent, reactive, ref } from 'vue'

  import { UserOutlined, LockOutlined, FontColorsOutlined } from '@ant-design/icons-vue'
  
  import { storage } from '@wanxiang/utils'

  import { useUserInfo } from '@/stores/userInfo'
  import { generateUUID } from '@/utils/other'
  // 动态加载滑块验证码组件
  const Verify = defineAsyncComponent(() => import('@/components/Verifition/Verify.vue'))

  // 定义变量内容
  // const autoRegisterEnable = ref(import.meta.env.VITE_REGISTER_ENABLE === 'true')
  const emit = defineEmits(['signInSuccess', 'change']) // 声明事件名称
  const loginFormRef = ref() // 定义LoginForm表单引用
  const loading = ref(false) // 定义是否正在登录中
  const state = reactive({
    isShowPassword: false,
    // 是否显示密码
    ruleForm: {
      // 表单数据
      username: import.meta.env.VITE_DEV_USERNAME ?? '',
      // 用户名
      password: import.meta.env.VITE_DEV_PASSWORD ?? '',
      // 密码
      code: '',
      // 验证码
      randomStr: 'blockPuzzle' // 验证码随机数
    }
  })
  const loginRules = reactive({
    username: [
      {
        required: true,
        trigger: 'blur',
        message: '请输入用户名'
      }
    ],
    // 用户名校验规则
    password: [
      {
        required: true,
        trigger: 'blur',
        message: '请输入密码'
      }
    ] // 密码校验规则
  })
  const verifyref = ref(null) // 定义verify组件引用
  // 是否开启验证码
  const verifyEnable = ref(import.meta.env.VITE_VERIFY_ENABLE === 'true')
  const verifyImageEnable = ref(import.meta.env.VITE_VERIFY_IMAGE_ENABLE === 'true')
  const imgSrc = ref('')

  // 调用图形证码进行校验
  const getVerifyImageCode = () => {
    state.ruleForm.randomStr = generateUUID()
    imgSrc.value = `${import.meta.env.VITE_API_URL}${
      import.meta.env.VITE_IS_MICRO == 'false' ? '/admin' : ''
    }/code/image?randomStr=${state.ruleForm.randomStr}`
  }

  // 调用滑块验证码进行校验
  const handleVerify = async () => {
    const valid = await loginFormRef.value.validate().catch(() => {}) // 表单校验

    if (valid && verifyEnable.value) {
      verifyref.value.show() // 显示验证组件
    } else if (valid) {
      onSignIn() // 调用登录方法
    }
  }

  // 滑块验证码校验成功调用后台登录接口
  const verifySuccess = (params) => {
    state.ruleForm.code = params.captchaVerification // 获取验证码
    onSignIn() // 调用登录方法
  }

  // 账号密码登录
  const onSignIn = async () => {
    loading.value = true // 正在登录中
    try {
      const params = {
        ...state.ruleForm
      }
      if (!verifyImageEnable.value) {
        delete params.code
      }
      storage.remove('viewTags')
      await useUserInfo().login(params) // 调用登录方法
      emit('signInSuccess') // 触发事件
    } finally {
      loading.value = false // 登录结束
      if (verifyImageEnable.value) {
        getVerifyImageCode()
      }
    }
  }
  onMounted(() => {
    if (verifyImageEnable.value) {
      getVerifyImageCode()
    }
  })
</script>
