import { registerMicroApps, start, initGlobalState, addGlobalUncaughtErrorHandler } from 'qiankun'
import { Session } from '@/utils/storage'
import { after } from 'lodash'

addGlobalUncaughtErrorHandler((event) =>
  console.log('===============addGlobalUncaughtErrorHandler=========', event)
)

function genActiveRule(routerPrefix, currentRoute = '') {
  return (location) => location.pathname.startsWith(routerPrefix)
}

// 初始化时包含token信息
const initialState = {
  token: Session.get('token'),
  refresh_token: Session.get('refresh_token'),
  currentApp: null
}

export const state = { ...initialState }

export const actions = initGlobalState(state)

actions.setGlobalState(state)

// 创建一个专门的状态管理对象
const stateManager = {
  lastUpdate: null,
  isUpdating: false,

  // 更新状态的方法
  updateState(newState) {
    // 如果新状态与最后一次更新的状态相同，则不更新
    if (
      this.lastUpdate &&
      this.lastUpdate.token === newState.token &&
      this.lastUpdate.refresh_token === newState.refresh_token
    ) {
      return
    }

    // 记录最后一次更新的状态
    this.lastUpdate = { ...newState }

    // 如果已经在更新中，则不重复更新
    if (this.isUpdating) {
      return
    }

    this.isUpdating = true
    Promise.resolve().then(() => {
      // 更新全局状态
      Object.assign(state, newState)
      actions.setGlobalState(state)

      // 更新 Session Storage
      if (newState.token !== undefined) {
        originalSet.call(Session, 'token', newState.token)
      }
      if (newState.refresh_token !== undefined) {
        originalSet.call(Session, 'refresh_token', newState.refresh_token)
      }

      this.isUpdating = false
    })
  }
}

// 添加更新token的方法
export const updateToken = (token, refresh_token) => {
  stateManager.updateState({ token, refresh_token })
}

// 重写Session的set方法，使其在设置token时自动同步到qiankun
const originalSet = Session.set
Session.set = function (key, value) {
  // 如果是token相关的更新，走状态管理器
  if (key === 'token' || key === 'refresh_token') {
    const update = {}
    update[key] = value
    stateManager.updateState(update)
  } else {
    // 非token相关的更新，直接调用原始方法
    originalSet.call(this, key, value)
  }
}
// console.log('location', location)

// console.log(import.meta.env)
const applicationMap = {
  icar: {
    development: 'https://localhost:8080/icar/',
    test: 'https://cherywifi-legend-dev.omodaglobal.com',
    uat: 'https://odin-dms-uat.mychery.com',
    production: 'https://odin-dms.mychery.com'
  },
  ka: {
    development: 'https://kamc-dev.mychery.com',
    test: 'https://kamc-sit.mychery.com',
    uat: 'https://kamc-uat.mychery.com',
    production: 'https://kamc.mychery.com'
  }
}

console.log('主应用初始化state：', state)

const apps = [
  {
    name: 'icar', // 微应用的名称
    entry: '/icar_admin/index.html', // 微应用的 entry
    // entry: import.meta.env.DEV ? 'http://localhost:3001' : location.origin.replace('odin', 'dms'),
    // 微应用的 entry

    // entry: '//localhost:3001',
    container: '#qiankun-icar', // 微应用挂载的容器
    activeRule: genActiveRule('/icar') // 激活规则
  }
]

export const run = () => {
  // 确保容器存在后再启动
  const waitForContainer = () => {
    const container = document.querySelector('#qiankun-icar')
    if (container) {
      registerApps()
      start({
        sandbox: {
          // experimentalStyleIsolation: true
        },
        prefetch: false, // 关闭预加载
        singular: true // 单实例模式
      })
    } else {
      setTimeout(waitForContainer, 100)
    }
  }

  waitForContainer()
}
export const registerApps = () => {
  registerMicroApps(apps, {
    // 加载子应用前，可以用来加载进度条
    beforeLoad: (app) => {
      console.log('before load', app.name)
      return Promise.resolve()
      // console.log('beforeLoad', app.name)
      // 加载子应用前，关闭主应用的所有全局样式以避免影响子应用
      // document.querySelectorAll('link[rel="stylesheet"]')?.forEach((element) => {
      //   element.disabled = true
      // })
    },
    beforeMount: (app) => {
      console.log('before mount', app.name)
      return Promise.resolve()
      // console.log('beforeMount', app.name)
    },
    // 加载子应用后，可以用来关闭进度条
    afterMount: (app) => {
      console.log('after mount', app.name)

      actions.setGlobalState(state)
      return Promise.resolve()
      // console.log('afterMount', app.name)
    },
    beforeUnmount: (app) => {
      console.log('before unmount', app.name)
      return Promise.resolve()
      // console.log('beforeUnmount', app.name)
      // 卸载子应用时，开启主应用的全局样式
      // document.querySelectorAll('link[rel="stylesheet"]')?.forEach((element) => {
      //   element.disabled = false
      // })
    },
    afterUnmount: (app) => {
      console.log('after unmount', app.name)
      return Promise.resolve()
      // console.log('afterUnmount', app.name)
    }
  })
}
