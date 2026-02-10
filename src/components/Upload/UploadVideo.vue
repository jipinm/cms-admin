<template>
  <div class="upload-video">
    <a-upload
      :disabled="disabledStatus"
      v-bind="$attrs"
      :accept="fileType.join(',')"
      v-model:file-list="fileList"
      list-type="picture-card"
      :before-upload="beforeUpload"
      :customRequest="handleHttpRequest"
      @preview="handlePreview"
    >
      <template #itemRender="{ file }">
        <div class="ant-upload-list-item">
          <!-- {{ file }} -->
          <video style="width: 100%; height: 100%" :src="file?.url || file?.response?.url"></video>
          <div class="preview-icon">
            <div @click="handlePreview(file)">
              <EyeOutlined style="width: 16px; height: 16px" />
            </div>
            <div @click="syncFileList(file.uid)">
              <DeleteOutlined style="width: 16px; height: 16px" />
            </div>
          </div>
        </div>
      </template>
      <div v-if="fileList.length < props.maxCount">
        <PlusOutlined />
        <div class="ant-upload-text">上传</div>
      </div>
    </a-upload>
    <span class="a-upload__tip" @click.stop="() => {}">
      <slot name="tip"></slot>
    </span>
    <a-modal :open="preview.show" :title="preview.title" :footer="null" @cancel="handleCancel">
      <video controls style="width: 100%" :src="preview.url"></video>
    </a-modal>
  </div>
</template>
<script setup name="uploadVideo">
  import { reactive, ref, computed } from 'vue'
  import { PlusOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons-vue'
  import request from '@/utils/request'
  import { useMessage } from '@/hooks/message'

  const message = useMessage()

  const emits = defineEmits(['update:modelValue'])
  const props = defineProps({
    modelValue: {
      type: Array,
      default: []
    },
    disabledStatus: {
      type: Boolean,
      default: false
    },
    pathType: {
      type: String,
      default: '/admin/files/upload'
    },
    maxCount: {
      type: Number,
      default: 1
    },
    fileSize: {
      type: Number,
      default: 100 // 默认最大150MB
    },
    fileType: {
      type: Array,
      default: () => ['video/mp4', 'video/ogg', 'video/flv', 'video/avi', 'video/wmv', 'video/rmvb']
    }
  })
  const fileListBridge = ref([])
  const preview = reactive({
    show: false,
    url: undefined,
    title: undefined
  })

  const fileList = computed({
    get() {
      if (props.modelValue && Array.isArray(props.modelValue)) {
        return props.modelValue
      }
      return fileListBridge.value
    },
    set(v) {
      if (props.modelValue) {
        emits('update:modelValue', v)
      } else {
        fileListBridge.value = v
      }
    }
  })

  function syncFileList(uid) {
    fileList.value = fileList.value.filter((f) => f.uid !== uid)
  }

  function beforeUpload(file) {
    const videoSize = file.size / 1024 / 1024 < props.fileSize
    const videoType = props.fileType?.length ? props.fileType.includes(file.type) : true
    if (!videoType) {
      message.warning('上传文件格式有误!')
      syncFileList(file.uid)
      return videoType
    }
    if (!videoSize) {
      setTimeout(() => {
        message.warning(`文件不可超过 ${props.fileSize}M！`)
        syncFileList(file.uid)
      }, 0)
      return videoSize
    }
    return file
  }

  function handleHttpRequest({ file, onProgress, onSuccess }) {
    const uploadForm = new FormData()
    uploadForm.append('file', file)
    uploadForm.append('type', props.pathType)
    request({
      url: `${props.pathType}`,
      method: 'post',
      data: uploadForm,
      onUploadProgress: ({ total, loaded }) => {
        const _loaded = loaded / total === 1 ? 0.99 : loaded / total
        onProgress({ percent: Math.round(_loaded * 100).toFixed(2) / 1 }, file)
      }
    })
      .then((res) => {
        onSuccess(
          {
            name: res.data?.name ?? '',
            url: res.data?.url
          },
          file
        )
        message.success(res.msg ?? '上传成功')
      })
      .catch((err) => {
        message.error(err.msg ?? '上传失败')
        syncFileList(file.uid)
      })
  }

  const handlePreview = async (file) => {
    preview.show = true
    preview.url = file.url || file?.response?.url
    preview.title =
      file.name || file?.response?.name || file.url.substring(file.url.lastIndexOf('/') + 1)
  }

  function handleCancel() {
    preview.show = false
    preview.title = undefined
    preview.url = undefined
  }
</script>
<style scoped lang="less">
  .ant-upload-text {
    margin-top: 8px;
    color: #666;
  }
  .preview-icon {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 24px;
    color: white;
    cursor: pointer;
    z-index: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
  }
  .a-upload__tip {
    font-size: 12px;
    color: #86909c;
  }
  // :deep(.ant-upload-list-item) {
  //   height: 100% !important;
  // }
  // :deep(.ant-upload-list-item-container) {
  //   width: 100% !important;
  //   height: 200px !important;
  // }
  :deep(.ant-upload.ant-upload-select) {
    background-color: rgba(0, 0, 0, 0.04) !important;
  }
</style>
