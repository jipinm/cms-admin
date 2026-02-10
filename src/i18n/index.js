import { createI18n } from 'vue-i18n'
import pinia from '@/stores/index'
import { storeToRefs } from 'pinia'
import { useThemeConfig } from '@/stores/themeConfig'

// 定义语言国际化内容

/**
 * 说明：
 * 须在 pages 下新建文件夹（建议 `要国际化界面目录` 与 `i18n 目录` 相同，方便查找），
 * 注意国际化定义的字段，不要与原有的定义字段相同。
 * 1、/src/i18n/lang 下的 ts 为框架的国际化内容
 * 2、/src/i18n/pages 下的 ts 为各界面的国际化内容
 */

//  自带国际化
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import enUS from 'ant-design-vue/es/locale/en_US'
import 'dayjs/locale/zh-cn'
import 'dayjs/locale/en'
import { i18nChangeLanguage } from '@wangeditor-next/editor'
i18nChangeLanguage('en')
// const zhLocal = require('./zh')

import zhLocal from './zh'
import enLocal from './en'
import { watchEffect } from 'vue'

// 定义变量内容
const messages = {
  'en-GB': Object.assign({}, enLocal, enUS),
  'zh-CN': Object.assign({}, zhLocal, zhCN)
}

// 读取 pinia 默认语言
const stores = useThemeConfig(pinia)
const { themeConfig } = storeToRefs(stores)

// 导出语言国际化
export const i18n = createI18n({
  legacy: false,
  silentTranslationWarn: true,
  missingWarn: false,
  silentFallbackWarn: true,
  fallbackWarn: false,
  locale: themeConfig.value.globalI18n,
  // fallbackLocale: zhcnLocale.name,
  messages
})

export const t = i18n.global.t.bind(i18n)

export const locale = i18n.global.locale

export default i18n

// await fetchI18n()

// function mergeArrObj(list, key) {
//   let obj = {}
//   list[key].forEach((i) => {
//     obj = Object.assign({}, obj, i)
//   })
//   return obj
// }

// 远程获取i18n
// async function fetchI18n() {
//   const infoI18n = await info()
//   const messageLocal = {}
//   const itemizeLocal = {
//     en: [{ router: { home: 'Home' } }],
//     'zh-cn': [{ router: { home: t('f6e62f9642018cbb') } }]
//   }
//   const data = infoI18n.data.data
//   itemizeLocal['zh-cn'].push(...data['zh-cn'])
//   itemizeLocal.en.push(...data.en)
//   for (const key in itemizeLocal) {
//     messageLocal[key] = {
//       name: key,
//       ...mergeArrObj(itemizeLocal, key)
//     }
//   }
//   i18n.global.mergeLocaleMessage('zh-cn', messageLocal['zh-cn'])
//   i18n.global.mergeLocaleMessage('en', messageLocal['en'])
//   i18n.global.locale.value = themeConfig.value.globalI18n
// }
watchEffect(() => {
  let lang = themeConfig.value.globalI18n
  if (lang.indexOf('en') > -1) {
    i18nChangeLanguage('en')
  } else {
    i18nChangeLanguage('zh-cn')
  }
})
