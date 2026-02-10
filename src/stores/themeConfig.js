import { defineStore } from 'pinia'
import { Local } from '@/utils/storage'
/**
 * 修改配置时：
 * 1、需要每次都清理 `window.localStorage` 浏览器永久缓存
 * 2、或者点击布局配置最底部 `一键恢复默认` 按钮即可看到效果
 */
let defaultTheme = {}
// 获取缓存中的布局配置
if (Local.get('themeConfig')) {
  defaultTheme = Local.get('themeConfig')
  // console.log('defaultTheme', defaultTheme)
}

export const useThemeConfig = defineStore('themeConfig', {
  state: () => ({
    themeConfig: Object.assign(
      {
        // 网站主标题（菜单导航、浏览器当前网页标题、登录form顶部右侧）
        globalTitle: import.meta.env.VITE_TITLE,
        // 默认初始语言，可选值"<zh-CN|en|zh-tw>"，默认 zh
        globalI18n: 'zh-CN',
      },
      defaultTheme
    )
  }),
  actions: {
    setThemeConfig(data) {
      this.themeConfig = data.themeConfig
    }
  }
})
