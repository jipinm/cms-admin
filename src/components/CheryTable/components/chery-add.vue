<template name="add">
  <a-form
    ref="formRef"
    :model="addQueryForm"
    name="addForm"
    layout="vertical"
    @finish="onFinish"
    @finish-failed="onFinishFailed"
  >
    <a-row :gutter="24">
      <template
        v-for="(i, k) in props.column"
        :key="k"
      >
        <a-col
          :span="12"
          v-if="i.isAdded && hiddenField(i)"
        >
          <!-- 审核时不验证表单 -->
          <a-form-item
            :label="i.title"
            :name="i.dataIndex"
            :rules="[
              { required: props.modalState === '001' ? false : true, message: `${i.title}字段必填` }
            ]"
          >
            <CheryInput
              v-if="i.type == 'input'"
              :label="i.title"
              v-model="addQueryForm[i.dataIndex]"
              :disabled="isDisabled(i)"
            />
            <CherySwitch
              v-if="i.type == 'boolean'"
              v-model="addQueryForm[i.dataIndex]"
              :disabled="isDisabled(i)"
            />
            <CheryDate
              v-if="i.type == 'date' || i.type == 'rangeDate'"
              v-model="addQueryForm[i.dataIndex]"
              :disabled="isDisabled(i)"
            />
            <SingleDate
              v-if="i.type == 'singleDate'"
              v-model="addQueryForm[i.dataIndex]"
              :disabled="isDisabled(i)"
            />
            <CherySelect
              v-if="i.type == 'select'"
              :label="i.title"
              v-model="addQueryForm[i.dataIndex]"
              :options="i.options"
              :disabled="isDisabled(i)"
            />
          </a-form-item>
        </a-col>
      </template>
    </a-row>
    <slot></slot>
    <br />
    <!-- <div class="footer">
      <a-form-item>
        <a-button type="primary" html-type="submit" :loading="loading"> 提交 </a-button>
        <a-button @click="resetForm(formRef)">重置</a-button>
      </a-form-item>
    </div> -->
  </a-form>
</template>

<script setup>
  import { ref } from 'vue'

  import {
    Input as CheryInput,
    Select as CherySelect,
    Switch as CherySwitch,
    Date as CheryDate,
    SingleDate
  } from '@wanxiang/ant-design-vue'

  const props = defineProps({
    column: {
      type: Array,
      default: () => {
        return []
      }
    },
    rules: {
      type: Array,
      default: () => {
        return []
      }
    },
    modalState: {
      type: String,
      default: () => {
        return '100'
      }
    },
    // 新增，编辑，审核页面的字段黑名单，如果prop在黑名单内则disable
    blackList: {
      type: Object,
      default: () => {
        return {
          add: [],
          edit: [],
          audit: []
        }
      }
    }
  })

  const emit = defineEmits(['toClose', 'toSave'])

  const addQueryForm = defineModel('addQueryForm')
  const loading = defineModel('loading')

  const formRef = ref()

  const hiddenField = (i) => {
    return i.dataIndex.toLowerCase() !== 'id'
  }

  const isDisabled = (i) => {
    if (i.disabled) return true
    // 下面判断是否在黑名单中
    if (props.modalState === '001' && props.blackList.audit?.includes(i.dataIndex)) {
      return true
    }
    if (props.modalState === '100' && props.blackList.add?.includes(i.dataIndex)) {
      return true
    }
    if (props.modalState === '010' && props.blackList.edit?.includes(i.dataIndex)) {
      return true
    }
  }

  const onFinish = (values) => {
    emit('toSave', values)
    loading.value = false
  }
  const onFinishFailed = (errorInfo) => {
    loading.value = false
  }

  const resetForm = (formEl) => {
    formRef.value.clearValidate()
    if (!formEl) return
    formEl.resetFields()
  }

  const validateForm = async () => {
    loading.value = true
    const valid = await formRef.value.validate()
    loading.value = false
    return valid
  }

  defineExpose({
    validateForm,
    resetForm
  })
</script>

<style scoped>
  .search {
    margin-bottom: 20px;
  }
  .footer {
    display: flex;
    justify-content: flex-end;
  }
</style>
