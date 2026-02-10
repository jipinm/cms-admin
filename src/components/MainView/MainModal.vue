<template>
  <a-modal
    v-model:open="visible"
    :title="title"
    attrs
    @cancel="handleCancel"
    @ok="handleSubmit"
    :width="width + 'vw'"
    :footer="attrs.footer ?? (modelFooter.hideFooter ? null : undefined)"
  >
    <template #footer v-if="!modelFooter.hideFooter">
      <a-button key="back" @click="handleCancel" v-if="!modelFooter.hideCancel">{{
        modelFooter.cancelText ?? '取消'
      }}</a-button>
      <a-button key="submit" type="primary" @click="handleSubmit" v-if="!modelFooter.hideSubmit">{{
        modelFooter.submitText ?? '确定'
      }}</a-button>
    </template>
    <!-- {{ fields }} -->
    <!-- {{ addQueryForm }} -->
    <a-form ref="formRef" :model="addQueryForm" :key="formKey" layout="vertical">
      <a-row :gutter="24">
        <template v-for="(field, index) in fields" :key="index">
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
              :class="field.isText ? 'form-text-item' : ''"
            >
              <!-- :rules="[{ required: true, message: `${field.title}是必填项！` }]" -->
              <component
                v-if="field.isCustome"
                :is="field.component"
                v-model:value="addQueryForm[field.dataIndex]"
                v-bind="field.attrs(addQueryForm)"
                v-on="field.ons(addQueryForm, emit)"
                :disabled="field.disabled"
              />
              <template v-else>
                <CheryInput
                  v-if="field.type == 'input'"
                  :label="field.title"
                  v-model="addQueryForm[field.dataIndex]"
                  :disabled="field.disabled"
                />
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
                  v-if="field.type == 'singleDate'"
                  v-model="addQueryForm[field.dataIndex]"
                  :disabled="field.disabled"
                />
                <CherySelect
                  v-if="field.type == 'select'"
                  :label="field.title"
                  v-model="addQueryForm[field.dataIndex]"
                  :options="field.options"
                  :disabled="field.disabled"
                  @change="() => (field.onChange ? field.onChange(addQueryForm) : '')"
                />
                <cheryGroup
                  v-if="field.type == 'inputGroup'"
                  v-model="addQueryForm[field.dataIndex]"
                  :label="field.title"
                  :options="field.options"
                  :disabled="field.disabled"
                  @change="() => (field.onChange ? field.onChange(addQueryForm, fields) : '')"
                />
                <cheryChange
                  v-if="field.type == 'inputChange'"
                  v-model="addQueryForm[field.dataIndex]"
                  :label="field.title"
                  :options="field.options"
                  :disabled="field.disabled"
                  @change="() => (field.onChange ? field.onChange(addQueryForm, fields) : '')"
                />
              </template>
            </a-form-item>
          </a-col>
        </template>
      </a-row>
    </a-form>
    <slot />
  </a-modal>
</template>

<script setup>
  import { ref, reactive, watch, computed, useAttrs } from 'vue'
  import CheryInput from './components/form/chery-inputOld.vue'
  import CherySelect from './components/form/chery-select.vue'
  import CheryDate from './components/form/chery-date.vue'
  import SingleDate from './components/form/chery-singleDate.vue'
  import CherySwitch from './components/form/chery-switch.vue'
  import cheryGroup from './components/form/chery-inputGroup.vue'
  import cheryChange from './components/form/chery-inputChange.vue'
  import _ from 'lodash'

  const props = defineProps({
    visible: Boolean,
    title: String,
    fields: Array,
    preprocessFields: {
      type: Function,
      default: (fields) => _.cloneDeep(fields)
    },
    width: {
      type: Number,
      default: 80
    },
    spanValue: {
      type: Number,
      default: 12
    },
    modelFooter: {
      type: Object,
      default: () => ({
        hideFooter: false,
        hideCancel: false,
        hideSubmit: false
        // submitText: '确定',
        // cancelText: '取消'
      })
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
      console.log('preprocessFields changed', fields.value)
      console.log(props.preprocessFields.toString())
    }
  )

  const visible = computed({
    get: () => props.visible,
    set: (value) => emit('update:visible', value)
  })

  const addQueryForm = defineModel('form')

  const emit = defineEmits(['submit', 'close'])

  const formRef = ref(null)

  const handleCancel = () => {
    formRef.value.clearValidate()
    emit('close')
  }

  // const handleSubmit = async () => {
  //   try {
  //     const valid = await formRef.value.validate()
  //     console.log('valid:', valid)
  //     emit('submit', { ...addQueryForm.value })
  //   } catch (error) {
  //     console.error('Validation failed:', error)
  //   }
  // }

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
      console.log('valid:', valid)

      // 此时 addQueryForm.value 已经过预处理，可以安全提交
      emit('submit', { ...addQueryForm.value })
    } catch (error) {
      console.error('Validation failed:', error)
    }
  }

  watch(
    () => props.fields,
    (newFields) => {
      // Reset form state when fields change
      for (const field of newFields) {
        addQueryForm[field.dataIndex] = ''
      }
    }
  )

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
</script>

<style scoped>
  /* 在这里添加你的自定义样式 */
  /* form-item样式 */
  .form-text-item {
    :deep(.ant-form-item-required) {
      font-family: Misans-Regular;
      font-size: 14px;
      color: rgba(8, 18, 37, 0.65);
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
</style>
