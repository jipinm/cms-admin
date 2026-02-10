<template>
  <a-upload-dragger
    class="file-picker"
    v-model:fileList="fileList"
    :accept="props.accept"
    :beforeUpload="beforeUpload"
    :showUploadList="false"
    @change="handleChange"
  >
    <template v-if="innerFile">
      <p class="ant-upload-drag-icon">
        <FileOutlined />
      </p>
      <p class="ant-upload-text">{{ innerFile?.name }}</p>
      <p class="ant-upload-hint"> </p>
    </template>
    <template v-else>
      <p class="ant-upload-drag-icon">
        <inbox-outlined></inbox-outlined>
      </p>
      <p class="ant-upload-text">点击或拖拽文件至此</p>
      <p class="ant-upload-hint">
        {{ props.placeholder || '文件格式仅支持xls,xlsx,csv' }}
      </p>
    </template>
  </a-upload-dragger>
</template>
<script name="FilePicker" setup>
  import { InboxOutlined, FileOutlined } from '@ant-design/icons-vue'
  import { useMessage, useMessageBox } from '@/hooks/message'

  const emit = defineEmits(['update:value'])
  const props = defineProps({
    value: {
      type: File
    },
    size: {
      type: Number,
      default: 1024 * 1024 * 10
    },
    accept: {
      type: String,
      default: '.xls,.xlsx,.csv'
    },
    placeholder: {
      type: String
      // default: '文件格式仅支持xls,xlsx,csv'
    }
  })

  const fileList = ref()
  const innerFile = ref(props.value)

  watch(
    () => props.value,
    (val) => {
      if (val != innerFile.value) {
        innerFile.value = val
      }
    }
  )

  const beforeUpload = (file) => {
    return false
  }
  function handleChange({ file }) {
    const { size, name } = file
    if (size > props.size) {
      useMessage().error(
        `文件不能大于${Number(props.size / 1024 / 1024).toFixed(2)}MB，当前文件大小：${Number(size / 1024 / 1024).toFixed(2)}MB`
      )
      return
    }
    const r = /\.[^.]+$/.exec(name.toLocaleUpperCase())
    if (!r || props.accept.toLocaleUpperCase().indexOf(r[0]) == -1) {
      useMessage().error(
        `${props.placeholder || '文件格式仅支持xls,xlsx,csv'}，当前文件格式为：${r[0]}`
      )
      return
    }
    innerFile.value = file
    emit('update:value', file)
  }
</script>
<style lang="less" scoped>
  .file-picker {
    width: 100%;
    height: 100%;
    .ant-upload-drag-icon {
      font-size: 70px;
      line-height: 1;
      color: #999;
    }
    .ant-upload-text {
      font-size: 16px;
      color: #999;
    }
    .ant-upload-hint {
      font-size: 12px;
      min-height: 22px;
      color: #999;
    }
  }
</style>
