<template>
  <Form
    :label-width="props.layout == 'vertical' ? 'auto' : labelWidth"
    ref="formRef"
    class="c-dynamic-form"
    :scrollToFirstError="true"
    v-bind="rawAttrs"
    :layout="props.layout"
  >
    <Row :gutter="24">
      <template v-for="column in columns" :key="column.prop">
        <Col :span="column.span || span" v-if="getDisplay(column, modelData, formType)">
          <!-- 'ant-col',
              `ant-col-${column.span || span}`, -->
          <FormItem
            :name="column.prop"
            :class="[
              `form-item--${column.prop}`,
              column.offset ? `ant-col-offset-${column.offset}` : ''
            ]"
            v-bind="{
              ...getFormItemAttrs(column, modelData, formType),
              ...validateInfos[column.prop]
            }"
            :label-col="props.layout == 'vertical' ? { span: 6 } : column.labelCol || { span: 6 }"
            :label-width="props.layout == 'vertical' ? '' : column.labelWidth || labelWidth"
          >
            <template #label>
              {{ column.label }}
              <Tooltip
                placement="top"
                v-if="column.labelTips || !!$slots[`${column.prop}LabelTips`]"
              >
                <template #content>
                  <slot :name="`${column.prop}LabelTips`">
                    {{ column.labelTips }}
                  </slot>
                </template>
                <Icon class="icon-tips" name="InfoFilled"></Icon>
              </Tooltip>
            </template>
            <slot :name="column.prop" :row="modelData" :column="column" :readonly="readonly">
              <template v-if="readonly && column.options">
                <b>{{ findByValues(column.options, modelData[column.prop], 'value', 'label') }}</b>
              </template>
              <template v-else-if="readonly && column.render">
                <b>{{ column.render(modelData, column) }}</b>
              </template>

              <template v-else>
                <component
                  :is="getComponent(column, modelData, formType, readonly)"
                  v-model="modelData[column.prop]"
                  :row="modelData"
                  :column="column"
                  :class="`c-dynamic-form-item__${column.prop}__inner`"
                  v-bind="getAttrs(column, modelData, formType)"
                >
                  <slot :name="`${column.prop}FormSlot`"></slot>
                </component>
              </template>
            </slot>
          </FormItem>
        </Col>
      </template>
    </Row>
  </Form>
</template>
<script setup name="DynamicForm">
  // 导入 Vue 的钩子和 Ant Design 组件
  import { useAttrs, computed } from 'vue'
  import { Form as AForm } from 'ant-design-vue'

  import Form from './form'
  import FormItem from './form-item'
  import Icon from '../basic/icon'

  import { Row, Col } from '../basic/layout'
  import Tooltip from '../feedback/tooltip.vue'

  import { findByValues } from '../utils'

  import { getComponent, getAttrs, getFormItemAttrs, getDisplay, getRules } from '../utils/dynamic'
  // 定义组件的属性
  const props = defineProps({
    columns: { type: Array },
    rules: {},
    span: {
      type: Number,
      default: 24
    },
    labelWidth: {
      type: String,
      default: '120px'
    },
    formatter: {
      type: Function,
      default: (row, column) => row[column.prop]
    },
    formType: String,
    readonly: Boolean,
    checkRules: { type: Boolean, default: false },
    layout: {
      type: String,
      default: 'vertical'
    }
  })

  // 定义模型数据
  const modelData = defineModel()

  // 使用 Ant Design 的表单钩子
  const useForm = AForm.useForm

  // 获取原始属性
  const rawAttrs = useAttrs()

  // 计算规则
  const myRules = computed(() => {
    return props.readonly || !props.checkRules
      ? {}
      : props.rules ||
          props.columns.reduce((acc, column) => {
            acc[column.prop] = getRules(column, modelData.value, props.formType)
            return acc
          }, {})
  })

  // 使用表单钩子

  const {
    validateInfos,
    clearValidate,
    validate: _validate,
    validateFields,
    resetFields
  } = useForm(modelData, myRules, {})

  const validate = async (...args) => {
    return await _validate(...args)
  }

  // 暴露表单相关方法
  defineExpose({
    clearValidate,
    validate,
    validateFields,
    resetFields
  })
</script>

<style lang="scss">
  .c-dynamic-form {
    padding: 0;
    .ant-form-item-label {
      width: var(--labelWidth);
      max-width: var(--labelWidth);
      flex-basis: var(--labelWidth);
    }
    .lastItem {
      padding-top: 30px;
      flex: 1;
      display: flex;
      justify-content: right;
    }

    .ant-form-item-control-input-content {
      > *:not(.ant-button):not(.ant-space) {
        width: 100%;
      }
      .ant-picker {
        width: 100%;
      }
      .text {
        font-weight: bold;
      }
    }

    .ant-form-item-label {
      line-height: 22px;
      padding: 0 0 4px 0;
    }
  }
</style>
