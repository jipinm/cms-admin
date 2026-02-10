import * as CryptoJS from 'crypto-js'
import { validateNull } from './validate'
import axios from 'axios'
import { CommonHeaderEnum } from '@/utils/request'
import { nonce, getSign } from '@/utils/requestSign'
import { Session } from '@/utils/storage'
import { message } from 'ant-design-vue'
import { useMessage } from '@/hooks/message'
import { useThemeConfig } from '@/stores/themeConfig'
import { storeToRefs } from 'pinia'
import router from '@/router/index'
import pinia from '@/stores/index'

const [messageApi, contextHolder] = message.useMessage()
/**
 *加密处理
 */
export function encryption(src, keyWord) {
  const key = CryptoJS.enc.Utf8.parse(keyWord)
  // 加密
  var encrypted = CryptoJS.AES.encrypt(src, key, {
    iv: key,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  })
  return encrypted.toString()
}
/**
 * 设置浏览器标题国际化
 * @method const title = useTitle(); ==> title()
 */
export function useTitle() {
  const stores = useThemeConfig(pinia)
  const { themeConfig } = storeToRefs(stores)
  nextTick(() => {
    let globalTitle = themeConfig.value.globalTitle
    let webTitle = setTagsViewNameI18n(router.currentRoute.value)
    document.title = `${webTitle} - ${globalTitle}` || globalTitle
  })
}

/**
 * 设置 自定义 tagsView 名称、 自定义 tagsView 名称国际化
 * @param params 路由 query、params 中的 tagsViewName
 * @returns 返回当前 tagsViewName 名称
 */
export function setTagsViewNameI18n(item) {
  let tagsViewName = ''
  const { query, params } = item
  //修复tagsViewName匹配到其他含下列单词的路由
  const pattern = /^\{("(zh-cn|en|zh-tw)":"[^,]+",?){1,3}}$/
  if (query?.tagsViewName || params?.tagsViewName) {
    if (pattern.test(query?.tagsViewName) || pattern.test(params?.tagsViewName)) {
      // 国际化
      const urlTagsParams =
        (query?.tagsViewName && JSON.parse(query?.tagsViewName)) ||
        (params?.tagsViewName && JSON.parse(params?.tagsViewName))
      tagsViewName = urlTagsParams[i18n.global.locale.value]
    } else {
      // 非国际化
      tagsViewName = query?.tagsViewName || params?.tagsViewName
    }
  } else {
    // 非自定义 tagsView 名称
    tagsViewName = item.meta.title
  }
  return tagsViewName
}

/**
 * 自动适配不同的后端架构
 * 1. 例如 /act/oa/task ,在微服务架构保持不变,在单体架构编程 /admin/oa/task
 * 2. 特殊 /gen/xxx ,在微服务架构、单体架构编程 都需保持不变
 *
 * @param originUrl 原始路径
 */
const adaptationUrl = (originUrl) => {
  // 微服务架构 不做路径转换,为空不做路径转换
  const isMicro = import.meta.env.VITE_IS_MICRO
  if (validateNull(isMicro) || isMicro === 'true') {
    return originUrl
  }

  // 验证码服务
  if (originUrl?.startsWith('/code/')) {
    return `/admin${originUrl}`
  }

  // 如果是代码生成服务，不做路径转换
  if (originUrl?.startsWith('/gen')) {
    return originUrl
  }
  // 转为 /admin 路由前缀的请求
  return `/admin/${originUrl?.split('/').splice(2).join('/')}`
}

const other = {
  encryption: (src, keyWord) => {
    return encryption(src, keyWord)
  },
  adaptationUrl: (url) => {
    return adaptationUrl(url)
  }
}

export function downBlobFile(url, query, fileName) {
  return _downBlobFile(url, query, 'get', fileName)
}

export function downBlobFilePost(url, query, fileName) {
  return _downBlobFile(url, query, 'post', fileName)
}
/**
 *
 * @param url 目标下载接口
 * @param query 查询参数
 * @param fileName 文件名称
 * @returns {*}
 */
export function _downBlobFile(url, query, method, fileName) {
  // return request({
  //   url: url,
  //   method: 'get',
  //   responseType: 'blob',
  //   params: query
  // })
  const token = Session.getToken()
  const headers = {
    ['time-zone']: Intl.DateTimeFormat().resolvedOptions().timeZone,
    ['accept-language']: 'zh-cn',
    ['Cch']: window.btoa('cchp'),
    [CommonHeaderEnum.AUTHORIZATION]: `Bearer ${token}`,
    [CommonHeaderEnum.TENANT_ID]: Session.getTenant(),
    [CommonHeaderEnum.TENANT_CODE]: Session.getTenantCode()
  }
  let signature = getSign(url)
  if (signature) {
    config.headers['signature'] = signature.signature
    config.headers['nonce'] = nonce
    config.headers['timestamp'] = signature.timestamp
    config.headers['url'] = signature.url
  }
  let p = Promise.reject()
  let _url = `${import.meta.env.VITE_API_URL}${url}`
  if (url.startsWith('http')) {
    _url = url
  }
  if (method == 'get') {
    p = axios.get(_url, {
      params: query,
      responseType: 'blob',
      headers
    })
  }
  if (method == 'post') {
    p = axios.post(_url, query, {
      responseType: 'blob',
      headers
    })
  }
  return p
    .then(({ data, headers }) => {
      const [_, name] = headers['content-disposition']?.split?.('=') ?? []
      handleBlobFile(data, fileName || decodeURIComponent((name ?? '').replace("utf-8''", '')))
    })
    .catch((error) => {
      let reader = new FileReader()
      reader.readAsText(error)
      reader.onload = function (result) {
        try {
          let resData = JSON.parse(result.target.result)
          console.log(resData)
          if (resData.code) {
            messageApi.error(resData.msg)
          }
        } catch (e) {
          console.log(e)
        }
      }
    })
}

/**
 * blob 文件刘处理
 * @param response 响应结果
 * @returns
 */
export function handleBlobFile(response, fileName) {
  // 处理返回的文件流
  return new Promise((resolve, reject) => {
    const blob = response
    if (blob && blob.size === 0) {
      useMessage().error('内容为空，无法下载')
      return reject('url为空，无法下载')
    }
    const link = document.createElement('a')

    // 兼容一下 入参不是 File Blob 类型情况
    var binaryData = []
    binaryData.push(response)
    link.href = window.URL.createObjectURL(new Blob(binaryData))
    link.target = '_blank'
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    window.setTimeout(function () {
      // @ts-ignore
      URL.revokeObjectURL(blob)
      document.body.removeChild(link)
      resolve()
    }, 300)
  })
}
/**
 * URL 下载文件
 * @returns
 */
export function downloadByUrl(url) {
  return new Promise((resolve, reject) => {
    if (!url) {
      useMessage().error('url为空，无法下载')
      return reject('url为空，无法下载')
    }
    const link = document.createElement('a')

    link.href = url
    link.target = '_blank'
    link.download = true
    document.body.appendChild(link)
    link.click()
    window.setTimeout(function () {
      document.body.removeChild(link)
      resolve()
    }, 300)
  })
}
/**
 * 自定义字符串中间几位显示星号
 * @param text 字符串
 * @param start 显示星号的起始位置
 * @param end 显示星号的结束位置
 * @returns {string} 替换后的字符串
 */
export function maskText(text = '', start = 0, end) {
  if (!text) return ''
  if (end === undefined) {
    end = text.length
  }
  const maskedPart = '*'.repeat(end - start)
  return text.slice(0, start) + maskedPart + text.slice(end)
}

// 统一批量导出
export default other

/**
 * @description 生成唯一 uuid
 * @return string
 */
export function generateUUID() {
  if (typeof crypto === 'object') {
    if (typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID()
    }
    if (typeof crypto.getRandomValues === 'function' && typeof Uint8Array === 'function') {
      const callback = (c) => {
        const num = Number(c)
        return (num ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (num / 4)))).toString(
          16
        )
      }
      return '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, callback)
    }
  }
  let timestamp = new Date().getTime()
  let performanceNow =
    (typeof performance !== 'undefined' && performance.now && performance.now() * 1000) || 0
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    let random = Math.random() * 16
    if (timestamp > 0) {
      random = (timestamp + random) % 16 | 0
      timestamp = Math.floor(timestamp / 16)
    } else {
      random = (performanceNow + random) % 16 | 0
      performanceNow = Math.floor(performanceNow / 16)
    }
    return (c === 'x' ? random : (random & 0x3) | 0x8).toString(16)
  })
}

export function treeFilter(arr, fn = () => true, field = 'children') {
  if (Array.isArray(arr)) {
    const new_arr = arr.map((val) => ({ ...val }))
    return new_arr.filter((_val, _idx, _arr) => {
      _val[field] = treeFilter(_val[field], fn, field)
      const r = fn(_val, _idx, _arr)
      return (Array.isArray(_val[field]) && _val[field].length > 0) || r
    })
  }
}

export function treeMap(arr, fn = (val) => val, field = 'children') {
  if (Array.isArray(arr)) {
    return arr.map((_val, _idx, _arr) => {
      const new_val = { ..._val }
      new_val[field] = treeMap(new_val[field], fn, field)
      return fn(new_val, _idx, _arr)
    })
  } else {
    return arr
  }
}

export function treeEach(arr = [], fn = () => {}, ops = { field: 'children', level: 0 }) {
  if (Array.isArray(arr)) {
    ops.__level = ops.__level !== undefined ? ops.__level + 1 : 0
    arr.forEach((_val, _idx, _arr) => {
      treeEach(_val[ops.field], fn, { ...ops })
      if (ops.__level >= ops.level) {
        fn(_val, { idx: _idx, lvl: ops.__level }, _arr)
      }
    })
  }
}

/**
 * 列表结构转树结构
 * @param data
 * @param id
 * @param parentId
 * @param children
 * @param rootId
 * @returns {*}
 */
export function handleTree(data, id, parentId, children, rootId) {
  id = id || 'id'
  parentId = parentId || 'parentId'
  children = children || 'children'
  rootId =
    rootId ||
    Math.min.apply(
      Math,
      data.map((item) => {
        return item[parentId]
      })
    ) ||
    0
  //对源数据深度克隆
  const cloneData = JSON.parse(JSON.stringify(data))
  //循环所有项
  const treeData = cloneData.filter((father) => {
    const branchArr = cloneData.filter((child) => {
      //返回每一项的子级数组
      return father[id] === child[parentId]
    })
    branchArr.length > 0 ? (father[children] = branchArr) : ''
    //返回第一层
    return father[parentId] === rootId
  })
  return treeData !== '' ? treeData : data
}

/**
 * @description 添加单位
 * @param {String | Number} value 值 100
 * @param {String} unit 单位 px em rem
 */
export function addUnit(value, unit = 'px') {
  return !Object.is(Number(value), NaN) ? `${value}${unit}` : value
}
