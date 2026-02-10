import { message } from 'ant-design-vue'
const [messageApi, contextHolder] = message.useMessage()

export const validator = {
  checkNull: (value, errMessage = '数据为空') => {
    if (value === '' || value === null || value === undefined) {
      return errMessage
    }
  },
  checkREG: (value, errMessage = '匹配异常', { reg }) => {
    if (value && !reg.test(value)) {
      return errMessage
    }
  },
  checkLen: (value, errMessage = '长度限制', { min, max }) => {
    if ((min !== undefined && value.length < min) || (max !== undefined && value.length > max)) {
      return errMessage
    }
  },
  checkCustom: async (value, errMessage, { handle }) => {
    const res = await handle(value) // true -> 验证失败 false -> 验证成功
    return !res && errMessage
  },
  checkPhone: (value, errMessage = '请输入有效手机号码', { strict = false } = {}) => {
    if (!strict && !value) {
      return
    }
    if (!/^1[3-9]\d{9}$/.test(value)) {
      return errMessage
    }
  },
  checkNumber: async (value, errMessage = '请输入有效数字') => {
    if (isNaN(Number(value))) {
      return errMessage
    }
  },
  checkPositiveInteger: async (value, errMessage = '请输入有效的正整数') => {
    if (!/^\d+$/.test(value)) {
      return errMessage
    }
  },
  checkMoney: async (value, errMessage = '请输入正确金额，最多两位小数!') => {
    if (!/^-?\d+\.?\d{0,2}$/.test(value)) {
      return errMessage
    }
  },
  checkEmail: async (value, errMessage = '请输入有效的邮箱', { strict = false } = {}) => {
    if (!strict && !value) {
      return
    }
    if (!/^([el-zA-Z]|[0-9])(\w|-)+@[el-zA-Z0-9]+\.([el-zA-Z]{2,4})$/.test(value)) {
      return errMessage
    }
  }
}

export const useValidate =
  (methodName, { message, ...options } = {}) =>
  async (rule, value, callback) => {
    const methodFn = typeof methodName === 'function' ? methodName : validator[methodName]
    if (!methodFn) {
      callback('无效的验证规则')
    }
    const errorMessage = await methodFn(value, message, options)

    if (errorMessage) {
      callback(errorMessage)
    } else {
      callback()
    }
  }

export const useValidateList =
  (validatorList, silence = true) =>
  async (rule, value, callback = () => {}) => {
    let errMessage

    for (let i = 0, l = validatorList.length; i < l; i++) {
      const { method = 'checkCustom', message, ...options } = validatorList[i]

      errMessage = await validator[method](value, message, options)
      if (errMessage) {
        break
      }
    }
    if (errMessage && !silence) {
      messageApi.error(errMessage)
    }

    callback(errMessage || undefined)
    return errMessage || ''
  }
