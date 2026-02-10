import { FormRules, FormItemProps } from 'ant-design-vue'
import { ColumnCellsType } from 'ant-design-vue/es/components/table-v2/src/types'
import { Component } from 'vue'

export interface ColumnCellAttr extends ColumnCellsType {}

export interface ColumnFormItemAttr extends FormItemProps {
  type: string | Component
  rule: FormRules
  readonly
  disabled
}

export type OptionItem = {
  label: string
  value: string
}

export interface Column {
  label: string
  prop: string
  search: boolean
  editDisplay: boolean // 编辑态是否展示1
  display: boolean // 是否展示
  addDisplay: boolean // 新增态是否展示
  viewDisplay: boolean // 详情态是否展示
  cell: ColumnCellAttr
  option: Array<OptionItem>
}
