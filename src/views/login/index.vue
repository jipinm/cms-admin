<template>
  <div class="login min-h-full bg-white relative select-none">
    <div class="tenant">
      <!--  租户选择 -->
      <!-- <tenant @onChange="onChangTenant" /> -->
    </div>
    <img :src="bg" class="wave" />
    <div class="flex-c absolute right-5 top-3"></div>
    <div class="login-container">
      <div class="img">
        <img :src="illustration" />
      </div>
      <div class="login-box">
        <div class="login-form">
          <div class="my-3 text-6xl font-semibold">{{ tenantName }}</div>
          <div class="flex justify-center self-center">
            <div class="p-12 bg-white mx-auto rounded-3xl w-96">
              <div class="space-y-0">
                <!-- <register v-if="loginType === LoginTypeEnum.REGISTER" @change="changeLoginType" /> -->
                <password
                  v-if="loginType === LoginTypeEnum.PASSWORD"
                  @signInSuccess="signInSuccess"
                  @change="changeLoginType"
                />
                <!-- <mobile
                  v-if="loginType === LoginTypeEnum.MOBILE"
                  @signInSuccess="signInSuccess"
                  @change="changeLoginType"
                /> -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup name="loginIndex">
  import illustration from '@/assets/login/login_bg.svg'
  import bg from '@/assets/login/bg.png'
  //import miniQr from '/@/assets/login/mini_qr.png'
  import { formatAxis } from '@/utils/formatTime'
  import { useMessage } from '@/hooks/message'
  import { Session } from '@/utils/storage'
  import { LoginTypeEnum } from '@/api/login'

  import { getDefaultTenant } from '@/utils/tenant'

  // 引入组件
  const Password = defineAsyncComponent(() => import('./component/password.vue'))
  // const Mobile = defineAsyncComponent(() => import('./component/mobile.vue'))
  // const Social = defineAsyncComponent(() => import('./component/social.vue'))
  // const Register = defineAsyncComponent(() => import('./component/register.vue'))
  const Tenant = defineAsyncComponent(() => import('./component/tenant.vue'))

  // 定义变量内容
  const tenantName = ref()
  const route = useRoute()
  const router = useRouter()

  // 登录方式
  const loginType = ref(LoginTypeEnum.PASSWORD)

  // 修改登录类型
  const changeLoginType = (type) => {
    loginType.value = type
  }

  const onChangTenant = (obj) => {
    tenantName.value = obj?.name
  }

  // 登录成功后的跳转处理事件
  const signInSuccess = async () => {
    // 初始化登录成功时间问候语
    let curTenant = getDefaultTenant()

    if (!Session.get('tenantId')) {
      Session.set('tenantId', curTenant.id) // 写入到 session 存储
      Session.set('tenantCode', curTenant.code) // 写入到 session 存储
    }
    let currentTimeInfo = formatAxis(new Date())
    if (route.query?.redirect) {
      router.push({
        path: route.query?.redirect,
        query: Object.keys(route.query?.params).length > 0 ? JSON.parse(route.query?.params) : ''
      })
    } else {
      router.push('/')
    }
    // 登录成功提示
    const signInText = '欢迎回来！'
    useMessage().success(`${currentTimeInfo}，${signInText}`)
  }
</script>
<style scoped>
  .tenant {
    position: absolute;
    top: 0.75rem;
    right: 1.25rem;
    z-index: 9;
  }
  .wave {
    position: fixed;
    width: 100%;
    height: 100%;
    left: 0;
    bottom: 0;
    z-index: 0;
  }
  .login-container {
    width: 100vw;
    height: 100vh;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-gap: 18rem;
    padding: 0 2rem;
  }
  .img {
    display: flex;
    justify-content: flex-end;
    align-items: center;
  }
  .img img {
    z-index: 0;
    width: 500px;
  }
  .login-box {
    display: flex;
    align-items: center;
    text-align: center;
  }
  .login-form {
    width: 400px;
  }
  .login-footer {
    position: fixed;
    bottom: 0px;
  }
</style>
