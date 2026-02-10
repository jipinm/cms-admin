import { createRouter, createWebHistory } from 'vue-router'
import { notification } from 'ant-design-vue'
import { useMenuStore } from '@wanxiang/layout-ant'

import { formatAxis } from '@wanxiang/utils'

import { useMessage } from '@/hooks/message'

import { Session } from '@/utils/storage'

import { useUserInfo } from '@/stores/userInfo'

import { fetchList as fetchTenantList } from '@/api/admin/tenant'

// import NProgress from 'nprogress'
// import 'nprogress/nprogress.css'

import { validateNull } from '@/utils/validate'

import routes, { getAsynsRoutes } from './routes'

import { getDefaultTenant } from '@/utils/tenant'

import { useThemeConfig } from '@/stores/themeConfig'
import { storeToRefs } from 'pinia'

const dynamicViewsModules = import.meta.glob('../views/**/*.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach(async (to, from, next) => {
  const userStore = useUserInfo()
  if (to.meta.isAuth !== undefined && !to.meta.isAuth) {
    next()
    return
  }
  const token = userStore.token
  if (to.path === '/login') {
    // 登录
    next()
  } else {
    // Check if user has a token
    if (!token) {
      // No token, redirect to login
      next({ path: '/login', replace: true })
      return
    }
    
    if (!userStore.useHasInited) {
      try {
        await userStore.getUserInfos()
        Session.set('tenantCode', userStore.userInfos?.site?.code)
        Session.set('tenantId', userStore.userInfos?.site?.code)
        // maidian(to, userStore.userInfos.user.userId)
        const data = await getAsynsRoutes()

        const menuStore = useMenuStore()

        // const menus = flatMenu(data)
        const menus = filterMenuList(data)

        // debugger
        menuStore.setMenuList(menus)
        // menuStore.setMenuList(filterMenuList(data))
        // addRoutes(menus)
        addRoutes(data)
        next({
          path: to.path,
          query: to.query,
          replace: true
        })
      } catch (error) {
        // If failed to get user info, clear token and redirect to login
        userStore.setToken('')
        next({ path: '/login', replace: true })
        return
      }
    } else {
      next()
    }
    // console.log('router.getRoutes()', router.getRoutes())
  }
})

router.afterEach((to, from) => {})

// router.onError((error) => {
//   notification.error({
//     message: '路由错误',
//     description: error.message
//   })
// })

export default router

const ssoLogin = async (to, from, next) => {
  const ticket = to.query.ticket
  if (ticket) {
    let domain = window.location.href // 获取当前页面所在的域名
    /**
     * 当前租户的 Ref 对象。
     */
    let curTenant = getDefaultTenant(true)

    const tenantList = await fetchTenantList().catch(() => {})

    tenantList &&
      tenantList.data?.forEach((tenant) => {
        // 遍历租户列表
        if (
          !validateNull(tenant.tenantDomain) &&
          domain.includes(tenant.tenantDomain)
          // &&
          // isMatchedHost()
        ) {
          // 如果域名匹配当前租户，则自动填充租户信息
          curTenant = tenant
          //handleSetTenant(tenant)
        }
      })
    Session.set('tenantId', curTenant.id) // 写入到 session 存储
    Session.set('tenantCode', curTenant.code) // 写入到 session 存储

    const userStore = useUserInfo()
    await userStore.loginByTicket({ ticket }) // 调用登录方法
    // maidian(to, userStore.userInfos.user.userId)

    const currentTimeInfo = formatAxis(new Date())
    const signInText = '欢迎回来！'
    useMessage().success(`${currentTimeInfo}，${signInText}`)

    const newQuery = { ...to.query }
    delete newQuery.ticket

    next({ to: to.path, query: newQuery })

    // NProgress.done()
  } else {
    // NProgress.done()

    let split = '?'
    if ((import.meta.env.VITE_SSO_PROXY_PATH || '').indexOf('?') != -1) {
      split = '&'
    }
    // 去SSO登录页
    window.location.href = `${import.meta.env.VITE_SSO_PROXY_PATH ?? '/'}${split}client=${
      import.meta.env.VITE_SSO_CLIENT
    }&redirect=${encodeURIComponent(location.href)}`
    // next()
  }
}

const filterMenuList = (menuList) => {
  // 获取当前语言
  const storesThemeConfig = useThemeConfig()
  const { themeConfig } = storeToRefs(storesThemeConfig)
  const currentLang = themeConfig.value.globalI18n || 'zh-CN'

  console.log('themeConfig', themeConfig)
  console.log('currentLang', currentLang)
  // 递归处理菜单
  const processMenu = (menu) => {
    return menu.map((item) => {
      const newItem = { ...item }

      // 处理 meta 信息
      if (newItem.meta) {
        // 保存原始标题
        if (!newItem.meta.originalTitle) {
          newItem.meta.originalTitle = newItem.meta.title
        }
        // 根据语言切换标题
        newItem.meta.title =
          currentLang === 'en-GB'
            ? newItem.meta.titleEn || newItem.meta.originalTitle
            : newItem.meta.originalTitle
      }

      // 递归处理子菜单
      if (newItem.children && newItem.children.length > 0) {
        newItem.children = processMenu(newItem.children)
      }

      return newItem
    })
  }

  return processMenu(menuList)
}

const genRoutes = (list) => {
  list.forEach((item) => {
    item.path = item.path || ''
    if (item.url) {
      item.component = dynamicImport(dynamicViewsModules, item.url)
      // item.component = dynamicImport(dynamicViewsModules, '/home/index')
    }
    if (item.children) {
      item.redirect = item.children[0]?.path ?? ''
      genRoutes(item.children || [])
    }
    // 采用非中文命名路由

    item.name = (item.path || '').replace(/\//g, '.').substring(1)
  })
  return list
}
const addRoutes = (data) => {
  // const list = genRoutes(cloneDeep(data))
  const list = genRoutes(data)
  list.forEach((route) => {
    router.addRoute('layout', route)
  })
}

export function dynamicImport(dynamicViewsModules, component) {
  const keys = Object.keys(dynamicViewsModules)
  const matchKeys = keys.filter((key) => {
    const k = key.replace(/..\/views|../, '')
    return k.startsWith(`${component}.vue`)
  })
  if (matchKeys?.length === 1) {
    const matchKey = matchKeys[0]
    return dynamicViewsModules[matchKey]
  }
  if (matchKeys?.length > 1) {
    return false
  }
}
