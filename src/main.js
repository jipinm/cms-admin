import '@/utils/historyCompatible'
import { createApp } from 'vue'
import { i18n } from '@/i18n'

import './assets/main.css'

import { antIcon } from '@/utils/icon'
import App from './App.vue'
import router from './router'
import store from './stores'

import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'
import { Pane, Splitpanes } from 'splitpanes'
import 'splitpanes/dist/splitpanes.css'

import { storage } from '@wanxiang/utils'
import useCheryUI from 'cheryUI/installer'
import { permission } from './utils/permisson'

storage.namespace(import.meta.env.VITE_STORY_KEY)

// 埋点
const accountId = import.meta.env.VITE_ACCOUNT_ID
const dataSourceId = import.meta.env.VITE_DATA_SOURCE_ID
const serverUrl = import.meta.env.VITE_SERVER_URL
// gio('init', accountId, dataSourceId, {
//   serverUrl
//   // debug: true //debug调试能力
// })
// window.gio = gio
const app = createApp(App)

// 全局挂载
app.config.globalProperties.t = i18n.global.t
app.config.warnHandler = () => null

app.use(i18n)
app.use(store)
app.use(router)
app.use(Antd)
app.use(useCheryUI)
app.use(antIcon)
permission(app, router)
app.component('split-panes', Splitpanes)
app.component('split-panes-item', Pane)
app.mount('#app')

// console.log(window)
