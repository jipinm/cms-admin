<template>
  <Layout :custom-render="customRender">
    <template #logo>
      <img
        class="img"
        src="https://cdn-obs-appjg-dev.mychery.com/platform/public/image/20250221/20250221134605_2.png"
        alt=""
      />
    </template>
    <template #user-bar-right>
      <a-dropdown>
        <div class="icon">
          <img width="20px" :src="zhongwenIcon" v-if="locale === 'zh-CN'" />
          <img width="20px" :src="yingwenIcon" v-if="locale === 'en-GB'" />
        </div>
        <template #overlay>
          <a-menu>
            <template v-for="(value, key) in langConfig.langs" :key="key">
              <a-menu-item :disabled="state.disabledI18n === key" @click="onLanguageChange(key)">
                <span>{{ value.label }}</span>
              </a-menu-item>
            </template>
          </a-menu>
        </template>
      </a-dropdown>
    </template>
    <slot></slot>
    <slot></slot>
  </Layout>
  <ChangePasswordDialog ref="changePwdRef" />
  <!-- <CheckToken /> -->
</template>

<script setup>
import {storeToRefs} from 'pinia'
import Layout, {useMenuStore} from '@wanxiang/layout-ant'
import {Local, Session} from '@/utils/storage'
import {useThemeConfig} from '@/stores/themeConfig'
import {logout} from '@/api/login'
import langConfig from '@/i18n/language.json'
import {useUserInfo} from '@/stores/userInfo'
import {Modal} from 'ant-design-vue'
import {LogoutOutlined, UserOutlined} from '@ant-design/icons-vue'
import ChangePasswordDialog from './other/changePasswordDialog.vue'
// import CheckToken from './other/CheckToken'
import 'dayjs/locale/zh-cn'
import 'dayjs/locale/en'
import {useI18n} from 'vue-i18n'
import yingwenIcon from '@/assets/icons/icon-yingwen.svg'
import zhongwenIcon from '@/assets/icons/icon-zhongwen.svg'
import {useTitle} from '@/utils/other'
import {useRouter} from 'vue-router'

const router = useRouter()
  const changePwdRef = ref()
  const stores = useUserInfo()
  const { userInfos } = storeToRefs(stores)
  const storesThemeConfig = useThemeConfig()
  const { themeConfig } = storeToRefs(storesThemeConfig)
  const { locale } = useI18n()
  const state = reactive({
    disabledI18n: 'zh-CN'
  })

  provide('userInfo', userInfos)

  provide('layout', {
    showSearch: false,
    userDropdown: [
      // {
      //   key: 'pwdChange',
      //   handle: () => {
      //     changePwdRef.value.openDialog?.()
      //   },
      //   icon: EditOutlined,
      //   text: '修改密码'
      // },
      {
        key: 'personal',
        handle: () => {
          router.push('/personal')
        },
        icon: UserOutlined,
        text: '个人中心'
      },
      {
        key: 'outLogin',
        handle: () => {
          Modal.confirm({
            title: '提示',
            content: '此操作将退出登录, 是否继续?',
            async onOk() {
              try {
                // 清除登录用户ID 埋点
                // gdp('clearUserId')
                // 调用后台接口
                await logout()
                // window.location.href = '/api/admin/auth/sso/logout'
                // 清除缓存/token等
                Session.clear()
                // if (import.meta.env.VITE_SSO_SIGNOUT_PROXY_PATH) {
                //   const from = encodeURIComponent(window.location.href)
                //   if ((import.meta.env.VITE_SSO_SIGNOUT_PROXY_PATH || '').indexOf('?') == -1) {
                //     // 去SSO登出页
                //     window.location.href = `${
                //       import.meta.env.VITE_SSO_SIGNOUT_PROXY_PATH
                //     }?is_signout=1&back=${from}`
                //   } else {
                //     window.location.href = `${
                //       import.meta.env.VITE_SSO_SIGNOUT_PROXY_PATH
                //     }&is_signout=1&back=${from}`
                //   }
                // } else {
                // 使用 reload 时，不需要调用 resetRoute() 重置路由
                window.location.reload()
                // }
                return Promise.resolve()
              } catch {
                return Promise.reject()
              }
            },
            onCancel() {}
          })
        },
        icon: LogoutOutlined,
        text: '退出登录'
      }
    ]
  })

  const menuStore = useMenuStore()
  const menuList = computed(() => menuStore.menuList)

  const customRender = {
    menuIcon: (item) => {
      return `${import.meta.env.VITE_CDN}/assets/icons/layout_icon_${item.meta.icon}.png`
    }
  }
  // 语言切换
  const onLanguageChange = (lang) => {
    Local.remove('themeConfig')
    themeConfig.value.globalI18n = lang
    Local.set('themeConfig', themeConfig.value)
    locale.value = lang
    useTitle()
    initI18nOrSize('globalI18n', 'disabledI18n')

    // 切换菜单语言
    const updateMenuTitle = (menuList) => {
      menuList.forEach((menu) => {
        if (menu.meta) {
          // 保存原始标题
          if (!menu.meta.originalTitle) {
            menu.meta.originalTitle = menu.meta.title
          }
          // 根据语言切换标题
          menu.meta.title =
            lang === 'en-GB'
              ? menu.meta.titleEn || menu.meta.originalTitle
              : menu.meta.originalTitle
        }
        // 递归处理子菜单
        if (menu.children && menu.children.length > 0) {
          updateMenuTitle(menu.children)
        }
      })
    }

    // 更新菜单标题
    updateMenuTitle(menuList.value)

    location.reload()
  }

  // 初始化组件大小/i18n
  const initI18nOrSize = (value, attr) => {
    let val = Local.get('themeConfig')[value]
    if (attr == 'disabledI18n' && !isExist(val)) {
      val = ''
    }
    state[attr] = val ? val : state[attr]
    // state[attr] = Local.get('themeConfig')[value]
  }

  //防止缓存数据不一致报错
  const isExist = (val) => {
    return langConfig.langs[val]
  }

  // 页面加载时
  onMounted(() => {
    if (Local.get('themeConfig')) {
      initI18nOrSize('globalComponentSize', 'disabledSize')
      initI18nOrSize('globalI18n', 'disabledI18n')
    }
  })
</script>

<style lang="less" scoped>
  .img {
    width: 143px;
    height: auto;
  }

  .icon {
    display: flex;
    justify-content: center;
    margin-right: 20px;
    // background-color: #f4f4f4;
    border-radius: 50%;
    cursor: pointer;
    user-select: none;
  }
</style>
