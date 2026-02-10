<template>
  <div class="upload-img">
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
      <!--      <template #iconRender="{file}">-->
      <!--        <FileTextOutlined v-if="file.status === 'done'" />-->
      <!--        <LoadingOutlined v-else />-->
      <!--      </template>-->
      <div v-if="fileList.length < props.maxCount">
        <PlusOutlined />
        <div class="ant-upload-text">上传</div>
      </div>
    </a-upload>
    <span class="a-upload__tip" @click.stop="() => {}">
      <slot name="tip"></slot>
    </span>
    <a-modal :open="preview.show" :title="preview.title" :footer="null" @cancel="handleCancel">
      <img alt="example" style="width: 100%" :src="preview.url" />
    </a-modal>
  </div>
</template>
<script setup name="uploadImg">
  import { reactive, ref, computed } from 'vue'
  import { PlusOutlined } from '@ant-design/icons-vue'
  import request from '@/utils/request'
  // import { getFullImgUrl } from '@/utils/tools'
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
      // useravatar : 用户头像存储路径
      // mail : 邮件文件存储路径
      // im : IM聊天图片+语音存储路径
      // workflow : 临时文件存储路径
      // annex : 前端附件文件目录
      // annexpic : 前端附件图片目录
      // dataBackup : 数据库备份文件路径
      // document : 文档管理存储路径
      // preview :文件在线预览存储pdf
      // templatefile:文件模板存储路径
      // servicedirectory:前端文件目录
      // webdirectory:后端文件目录
      // codetemp:代码生成器生成位置
      // bivisualpath:大屏路径
    },
    maxCount: {
      type: Number,
      default: 1
    },
    fileSize: {
      type: Number,
      default: 10
    },
    fileType: {
      type: Array,
      default: () => ['image/jpeg', 'image/png', 'image/webp', 'image/jpg']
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

  //上传失败后，删除本地缓存
  function syncFileList(uid) {
    fileList.value = fileList.value.filter((f) => f.uid !== uid)
  }

  function beforeUpload(file) {
    const imgSize = file.size / 1024 / 1024 < props.fileSize
    const imgType = props.fileType?.length ? props.fileType.includes(file.type) : true
    if (!imgType) {
      message.warning('上传文件格式有误!')
      syncFileList(file.uid)
      return imgType
    }
    if (!imgSize) {
      setTimeout(() => {
        message.warning(`文件不可超过 ${props.fileSize}M！`)
        syncFileList(file.uid)
      }, 0)
      return imgSize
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
    preview.title = file.name || file.url.substring(file.url.lastIndexOf('/') + 1)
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

  .a-upload__tip {
    font-size: 12px;
    color: #86909c;
  }
  :deep(.ant-upload.ant-upload-select) {
    background-color: rgba(0, 0, 0, 0.04) !important;
  }
</style>
