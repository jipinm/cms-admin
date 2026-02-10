import Input from '../form/input'
import Text from '../basic/text'

import { useAsyncOptions, useAsyncOption } from '../hook/asyncOptions'

// 获取规则的函数
export const getRules = (column, row, formType) => {
  if ('rules' in column && !(column.prop in row)) {
    row[column.prop] = undefined
  }
  if (typeof column.rules === 'function') {
    return column.rules(column, row, formType)
  }
  return column.rules || []
}

// 获取占位符
export const getPlaceholder = (column) => {
  return column.placeholder || (column.options ? '请选择' : '请输入') + column.label
}

// 获取是否显示
export const getDisplay = (column, row, formType) => {
  if (typeof column.display === 'function') {
    return column.display(column, row, formType)
  }
  return 'display' in column ? column.display : true
}

// 获取组件
export const getComponent = (column, row, formType, readonly) => {
  try {
    return column.component(column, row, formType)
  } catch (e) {
    return column.component || (readonly ? Text : Input)
  }
}

// 获取选项
export const getOptions = (column, row, formType) => {
  if (!column.options) {
    useAsyncOption(column)
  }

  return column.options
}

// 获取禁用状态
export const getDisabled = (column, row, formType) => {
  if (typeof column.disabled === 'function') {
    return column.disabled(column, row, formType)
  }
  return !!column.disabled
}

// 获取表单项的属性
export const getFormItemAttrs = (column) => {
  // eslint-disable-next-line no-unused-vars
  const { disabled, placeholder, options, component, rules, asyncOptions, ...others } = column

  return { ...others }
}

// 获取属性
export const getAttrs = (column, row, formType) => {
  const { attrs = {} } = column
  return {
    disabled: getDisabled(column, row, formType),
    placeholder: getPlaceholder(column),
    options: getOptions(column, row, formType),
    ...attrs
  }
}
