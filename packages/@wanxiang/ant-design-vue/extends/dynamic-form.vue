<template>
  <!-- {{ fields }} -->
  <!-- {{ addQueryForm }} -->
  <a-form ref="formRef" :model="addQueryForm" :key="formKey" v-bind="$attrs">
    <a-row :gutter="16">
      <template v-for="(field, index) in fields" :key="index">
        <!-- {{ `${field.dataIndex}, ${addQueryForm[field.dataIndex]}` }} -->
        <!-- {{ field }} -->
        <a-col
          :span="field.spanValue ?? spanValue"
          v-if="!field.hidden"
          :class="isLastRow(fields, field, spanValue, index) ? 'last-row' : ''"
        >
          <a-form-item
            :key="index"
            :label="field.title"
            :name="field.dataIndex"
            :rules="
              field.rules != undefined
                ? field.rules
                : [{ required: field.validate, message: `${field.title}是必填项！` }]
            "
            v-permission="field.permission"
            :class="field.isText ? 'form-text-item' : ''"
          >
            <!-- {{ addQueryForm[field.dataIndex] }} -->
            <component
              v-if="field.isCustome && field.text"
              :is="field.component"
              v-model:value="addQueryForm[field.dataIndex]"
              v-bind="field.attrs ? field.attrs(addQueryForm) : {}"
              v-on="field.ons ? field.ons(addQueryForm, emit) : {}"
              :disabled="field.disabled"
              >{{ field.text(addQueryForm) }}</component
            >
            <component
              v-else-if="field.isCustome"
              :is="field.component"
              :ref="(el) => field.hasRef === true ? field.ref = el : ''"
              v-model:value="addQueryForm[field.dataIndex]"
              v-bind="field.attrs ? field.attrs(addQueryForm) : {}"
              v-on="field.ons ? field.ons(addQueryForm, emit) : {}"
              :disabled="field.disabled"
            ></component>
            <template v-else>
              <!-- {{ field }} -->
              <CheryInput
                v-if="field.type == 'input' && !field.placeholder && !field.isText"
                :label="field.title"
                v-model="addQueryForm[field.dataIndex]"
                :disabled="field.disabled"
              />
              <a-input
                v-if="field.type == 'input' && field.placeholder && !field.isText"
                style="width: 100%"
                :placeholder="field.placeholder"
                allowClear
                v-model:value="addQueryForm[field.dataIndex]"
                :disabled="field.disabled"
              />
              <a-tooltip
                v-if="field.type == 'input' && field.isText"
                v-model:open="addQueryForm['_tooltipOpen_form' + field.dataIndex]"
                trigger="contextmenu"
                :overlayStyle="{ 'z-index': 200000 }"
              >
                <template #title>{{
                  translate(addQueryForm[field.dataIndex], field, addQueryForm)
                }}</template>
                <span
                  class="form-text-nowarp"
                  @mouseenter="(e) => showTooltip(e, addQueryForm, field)"
                  @mouseleave="(e) => closeTooltip(e, addQueryForm, field)"
                  >{{ addQueryForm[field.dataIndex] }}</span
                >
              </a-tooltip>
              <CherySwitch
                v-if="field.type == 'boolean'"
                v-model="addQueryForm[field.dataIndex]"
                :disabled="field.disabled"
              />
              <CheryDate
                v-if="field.type == 'date' || field.type == 'rangeDate'"
                v-model="addQueryForm[field.dataIndex]"
                :disabled="field.disabled"
              />
              <SingleDate
                v-if="field.type == 'singleDate' && !field.isText"
                v-model="addQueryForm[field.dataIndex]"
                :disabled="field.disabled"
              />
              <a-tooltip
                v-if="field.type == 'singleDate' && field.isText"
                v-model:open="addQueryForm['_tooltipOpen_form' + field.dataIndex]"
                trigger="contextmenu"
                :overlayStyle="{ 'z-index': 200000 }"
              >
                <template #title>{{
                  translate(addQueryForm[field.dataIndex], field, addQueryForm)
                }}</template>
                <span
                  v-if="field.type == 'singleDate' && field.isText"
                  class="form-text-nowarp"
                  @mouseenter="(e) => showTooltip(e, addQueryForm, field)"
                  @mouseleave="(e) => closeTooltip(e, addQueryForm, field)"
                  >{{
                    addQueryForm[field.dataIndex]
                      ? dayjs(Number(addQueryForm[field.dataIndex])).format(
                          field.format ?? 'YYYY-MM-DD'
                        )
                      : ''
                  }}</span
                >
              </a-tooltip>
              <CherySelect
                v-if="field.type == 'select' && !field.placeholder && !field.isText"
                :label="field.title"
                v-model="addQueryForm[field.dataIndex]"
                :options="field.options"
                :disabled="field.disabled"
                :allowClear="field.allowClear"
                @change="() => (field.onChange ? field.onChange(addQueryForm, fields) : '')"
              />
              <a-select
                v-if="field.type == 'select' && field.placeholder && !field.isText"
                :placeholder="field.placeholder"
                :disabled="field.disabled"
                v-model:value="addQueryForm[field.dataIndex]"
                :allowClear="field.allowClear"
              >
                <a-select-option
                  v-for="item in field.options"
                  :key="item.value"
                  :value="item.value"
                  >{{ item.label }}</a-select-option
                >
              </a-select>
              <a-tooltip
                v-if="field.type == 'select' && field.isText"
                v-model:open="addQueryForm['_tooltipOpen_form' + field.dataIndex]"
                trigger="contextmenu"
                :overlayStyle="{ 'z-index': 200000 }"
              >
                <template #title>{{
                  translate(addQueryForm[field.dataIndex], field, addQueryForm)
                }}</template>
                <span
                  v-if="field.type == 'select' && field.isText"
                  class="form-text-nowarp"
                  @mouseenter="(e) => showTooltip(e, addQueryForm, field)"
                  @mouseleave="(e) => closeTooltip(e, addQueryForm, field)"
                  >{{
                    field.options?.find((item) => item.value == addQueryForm[field.dataIndex])
                      ?.label
                  }}</span
                >
              </a-tooltip>
            </template>
          </a-form-item>
        </a-col>
      </template>
    </a-row>
  </a-form>
  <slot />
</template>

<script setup>
  import { ref, watch, useAttrs } from 'vue'
  // import CheryInput from '../libs/input.vue'
  import CheryInput from '../libs/chery-input.vue'
  import CherySelect from '../libs/select.vue'
  import CheryDate from '../libs/date.vue'
  import SingleDate from '../libs/single-date.vue'
  import CherySwitch from '../libs/switch.vue'
  import _ from 'lodash'
  import dayjs from 'dayjs'

  const props = defineProps({
    fields: Array,
    preprocessFields: {
      type: Function,
      default: (fields) => _.cloneDeep(fields)
    },
    spanValue: {
      type: Number,
      default: 8
    }
  })

  const attrs = useAttrs()

  const fields = ref(props.fields)
  const formKey = ref(0)
  watch(
    () => props.preprocessFields,
    () => {
      fields.value = props.preprocessFields(props.fields)
      formKey.value++
    }
  )

  const addQueryForm = defineModel('form')

  const emit = defineEmits(['submit', 'close'])

  const formRef = ref(null)

  watch(
    () => props.fields,
    (newFields) => {
      // Reset form state when fields change
      for (const field of newFields) {
        addQueryForm[field.dataIndex] = ''
      }
    }
  )

  const handleCancel = () => {
    formRef.value.clearValidate()
    emit('close')
  }

  const handleSubmit = async () => {
    // 预处理表单数据，去除空格
    for (const key in addQueryForm.value) {
      if (typeof addQueryForm.value[key] === 'string') {
        const trimmedValue = addQueryForm.value[key].trim()
        if (!trimmedValue) {
          // 如果只包含空格，则设置为 null 或你希望的空值表示
          addQueryForm.value[key] = null
        } else {
          // 否则保留修剪后的值
          addQueryForm.value[key] = trimmedValue
        }
      }
    }

    try {
      const valid = await formRef.value.validate()
      emit('submit', { ...addQueryForm.value })
    } catch (error) {
      console.error('Validation failed:', error)
    }
  }

  const isLastRow = (fields, field, spanValue, index) => {
    // 先把spanValue赋值给每个field
    const spanValues = []
    fields.forEach((field) => {
      if (!field.spanValue) spanValues.push(spanValue)
      else spanValues.push(field.spanValue)
    })
    // 从后往前计算是否是最后一行
    let sum = 0
    for (let i = fields.length - 1; i >= index; i--) {
      sum += spanValues[i]
    }
    if (sum <= 24) return true
    return false
  }

  const decideShowStr = (data) => {
    if (data === 0) return data
    return data ?? '-'
  }
  const translate = (value, currentCol, form) => {
    if (currentCol.type == 'input') {
      return decideShowStr(value)
    }
    if (currentCol.type == 'select') {
      return currentCol.options?.find((item) => item.value == value)?.label ?? '-'
    }
    if (['date', 'rangeDate', 'singleDate'].includes(currentCol.type)) {
      return currentCol.valuetype == 'timestamp'
        ? value != null
          ? dayjs(Number(value)).format(currentCol.format)
          : '-'
        : value
    }
    if (currentCol.isCustome && currentCol.copyFun) {
      return currentCol.copyFun(form)
    }
    return value ?? '-'
  }

  const showTooltip = (e, record, column) => {
    if (e.target.offsetWidth < e.target.scrollWidth) {
      record['_tooltipOpen_form' + column.dataIndex] = true
    } else {
      record['_tooltipOpen_form' + column.dataIndex] = false
    }
  }
  const closeTooltip = (e, record, column) => {
    record['_tooltipOpen_form' + column.dataIndex] = false
  }

  defineExpose({
    handleCancel,
    handleSubmit,
    formRef
  })
</script>

<style scoped lang="less">
  /* 在这里添加你的自定义样式 */
  /* form-item样式 */
  .form-text-item {
    :deep(.ant-form-item-label) {
      > label {
        font-family: Misans-Regular;
        font-size: 14px;
        color: rgba(8, 18, 37, 0.65);
      }
    }
  }
  :deep(.ant-form-item-label) {
    padding-bottom: 4px !important;
  }
  :deep(.ant-form-item) {
    margin-bottom: 16px !important;
  }
  .last-row :deep(.ant-form-item) {
    margin-bottom: 0px !important;
  }

  .form-text-nowarp {
    width: 100%;
    display: block;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>
