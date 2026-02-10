<template>
  <a-modal
    v-model:visible="visible"
    title="上传文件"
    @ok="handleUpload"
    :confirmLoading="uploading"
    @cancel="handleCancel"
    width="80vw"
    :maskClosable="false"
  >
    <a-form :model="formState" layout="vertical">
      <a-form-item label="文件描述">
        <a-textarea v-model:value="formState.description" placeholder="请输入文件描述" :rows="2" />
      </a-form-item>
      <a-form-item label="存储目录">
        <a-input
          v-model:value="formState.directory"
          placeholder="请输入存储目录，例如：images/2024"
        />
      </a-form-item>
      <a-form-item>
        <a-checkbox v-model:checked="formState.useOriginalName">
          使用原始文件名（如果存储目录+文件名已存在，将会覆盖原来的文件，不使用原始文件名，将会自动生成文件名）
        </a-checkbox>
      </a-form-item>
    </a-form>

    <a-upload-dragger
      v-model:file-list="fileList"
      :multiple="true"
      list-type="picture"
      class="upload-list-inline"
      :before-upload="beforeUpload"
      :custom-request="() => {}"
      :auto-upload="false"
      @remove="onRemoveFile"
    >
      <p class="ant-upload-drag-icon">
        <inbox-outlined></inbox-outlined>
      </p>
      <p class="ant-upload-text">点击或拖拽文件到此区域上传</p>
      <p class="ant-upload-hint"> 支持单个或批量上传。严格禁止上传公司数据或任何其他敏感文件 </p>
    </a-upload-dragger>
  </a-modal>
</template>

<script setup>
  import { ref, reactive } from 'vue'
  import { message, Modal } from 'ant-design-vue'
  import { InboxOutlined } from '@ant-design/icons-vue'
  import { uploadMedia } from '@/api/media'

  const emit = defineEmits(['refresh'])
  const visible = ref(false)
  const fileList = ref([])
  const uploading = ref(false)

  const formState = reactive({
    description: '',
    directory: '',
    useOriginalName: false
  })

  // 获取文件状态样式
  const getFileStatusClass = (status) => {
    if (status === 'done') return 'success'
    if (status === 'error') return 'error'
    return ''
  }

  // 获取文件状态文本
  const getFileStatusText = (status) => {
    if (status === 'done') return '上传成功'
    if (status === 'error') return '上传失败'
    return '待上传'
  }

  // 打开弹窗
  const openDialog = () => {
    visible.value = true
    fileList.value = []
    formState.description = ''
    formState.directory = ''
    formState.useOriginalName = true
  }

  // 上传前校验
  const beforeUpload = (file) => {
    const isLt100M = file.size / 1024 / 1024 < 100
    if (!isLt100M) {
      message.error('文件大小不能超过 100MB!')
      return false
    }
    // 设置初始状态为待上传
    file.status = 'waiting'
    // 为每个文件添加 AbortController
    file.controller = new AbortController()
    return false // 阻止自动上传
  }

  // 自定义上传
  const customRequest = async ({ file, onSuccess, onError }) => {
    const formData = new FormData()
    formData.append('file', file.originFileObj || file)
    formData.append('description', formState.description)
    formData.append('directory', formState.directory)
    formData.append('useOriginFileName', formState.useOriginalName ? '1' : '0')

    try {
      // 传递 signal
      const { data } = await uploadMedia(formData, { signal: file.controller.signal })
      onSuccess(data)
      message.success(`${file.name} 上传成功`)
    } catch (error) {
      if (
        error.name === 'CanceledError' ||
        error.message === 'canceled' ||
        error.code === 'ERR_CANCELED'
      ) {
        message.warning(`${file.name} 上传已取消`)
      } else {
        message.error(`${file.name} 上传失败`)
      }
      onError(error)
    }
  }

  // 处理上传
  const handleUpload = async () => {
    if (fileList.value.length === 0) {
      message.warning('请选择要上传的文件')
      return
    }

    let invalidFile
    const hasInValid = fileList.value.filter((f) => {
      if (f.size / 1024 / 1024 > 100) {
        invalidFile = f
        return true
      } else {
        return false
      }
    })
    if (hasInValid.length) {
      message.error(`${invalidFile.name}文件大小不能超过 100MB!`)
      return
    }

    uploading.value = true
    try {
      // 更新所有文件状态为上传中
      fileList.value.forEach((file) => {
        file.status = 'uploading'
      })

      await Promise.all(
        fileList.value.map((file) => {
          return customRequest({
            file,
            onSuccess: () => {
              file.status = 'done'
            },
            onError: () => {
              file.status = 'error'
            }
          })
        })
      )
      // message.success('所有文件上传完成')
      visible.value = false
      emit('refresh')
    } catch (error) {
      //message.error('上传过程中出现错误')
    } finally {
      uploading.value = false
    }
  }

  const onRemoveFile = (file) => {
    file.controller.abort()
  }

  // 处理取消
  const handleCancel = () => {
    // 取消所有正在上传的请求
    fileList.value.forEach((file) => {
      if (file.controller) {
        file.controller.abort()
      }
    })
    visible.value = false
    fileList.value = []
    formState.description = ''
    formState.directory = ''
    formState.useOriginalName = false
    uploading.value = false
  }

  defineExpose({
    openDialog
  })
</script>

<style scoped>
  .upload-list {
    margin-top: 16px;
    max-height: 300px;
    overflow-y: auto;
  }

  .upload-item {
    display: flex;
    justify-content: space-between;
    padding: 8px;
    border-bottom: 1px solid #f0f0f0;
  }

  .upload-item .success {
    color: #52c41a;
  }

  .upload-item .error {
    color: #ff4d4f;
  }
  /* tile uploaded pictures */
  .upload-list-inline :deep(.ant-upload-list-item-container) {
    float: left;
    height: 74px !important;
  }
  .upload-list-inline :deep(.ant-upload-list-item) {
    float: left;
    width: 200px;
    margin-right: 8px;
  }
  /* .upload-list-inline [class*='-upload-list-rtl'] :deep(.ant-upload-list-item) {
    float: right;
  } */
</style>
