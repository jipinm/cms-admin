const needCookiesKey = [
  'token',
  'refresh_token',
  'tenantId',
  'tenantCode',
  'userInfos',
]

const keyAddPrefix = (key) => {
  if (needCookiesKey.includes(key)) {
    return key
  } else {
    return `${namespace}:${key}`
  }
}

const getStorage = (type = 1) => {
  return window[type ? 'localStorage' : 'sessionStorage']
}

let namespace = 'rdd'
const expTime = 7 * 24 * 60 * 60 * 1000
export const storage = {
  namespace: (name) => {
    namespace = name
  },
  get(name, type) {
    try {
      const json = getStorage(type).getItem(this.getKey(name))
      const item = JSON.parse(json)

      if (!item) return null

      if (item.expiration && Date.now() > item.expiration) {
        this.remove(name, type)
        return null
      }
      return item.type ? item.value : item
    } catch {
      return null
    }
  },
  set(name, value, expiration = expTime, type) {
    const item = {
      value: value,
      type: typeof value,
      expiration: expiration ? Date.now() + Number(expiration) : 0,
    }

    try {
      getStorage(type).setItem(this.getKey(name), JSON.stringify(item))
    } catch (error) {
      console.warn('error', error)
    }
  },
  remove(name, type) {
    getStorage(type).removeItem(this.getKey(name))
  },
  clear(type) {
    getStorage(type).clear()
  },
  getKey(key) {
    return keyAddPrefix(key)
  },
  // 获取当前存储的 token
  getToken() {
    return this.get('token', 0) || this.get('token', 1) || null
  },
  // 获取当前的租户
  getTenant() {
    return this.get('tenantId', 0) || this.get('tenantId', 1) || null
  },
  // 获取当前的租户
  getTenantCode() {
    // return 1
    return this.get('tenantCode', 0) || this.get('tenantId', 1) || null
  },
}
