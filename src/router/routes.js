import Layout from '@/layout/index.vue'

import { useMenuApi } from '@/api/system/menu.js'
// 基本路由
const routes = [
  {
    name: 'layout',
    path: '/',
    redirect: '/gallery',
    children: [
      {
        key: 'gallery',
        path: '/gallery',
        component: () => import('@/views/gallery/index.vue'),
        meta: {
          icon: 'targetManage',
          title: '工作台'
        }
      },
      {
        key: 'personal',
        name: 'personal',
        path: '/personal',
        component: () => import('@/views/personal/index.vue'),
        meta: {
          name: 'personal',
          title: '个人中心'
        }
      }
    ]
  },
  {
    path: '/login', // 登录
    name: 'staticRoutes.login',
    component: () => import('@/views/login/index.vue'),
    meta: {
      isAuth: false
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'staticRoutes.notFound',
    component: () => import('@/layout/other/404.vue'),
    meta: {}
  }
]

export default routes

export const getAsynsRoutes = async () => {
  const { data: menu } = await useMenuApi().getAdminMenu()
  // transformRoutes(menu)
  return menu
}

const transformRoutes = (menu) => {
  for (let i = 0; i < menu.length; i++) {
    const item = menu[i]
    if (item.id === '11200') {
      item.path = '/system/menu'
      item.url = '/system/menu/index'
    }
    if (item.children) {
      transformRoutes(menu[i].children)
    }
  }
}
