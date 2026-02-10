<template>
  <a-upload
    v-bind="$attrs"
    v-model:file-list="fileList"
    :accept="accept"
    :before-upload="beforeUpload"
    :customRequest="handleHttpRequest"
  >
    <template #iconRender="{ file }">
      <PaperClipOutlined v-if="file.status === 'done'" />
      <LoadingOutlined v-else-if="file.status === 'uploading'" />
      <PaperClipOutlined v-else />
    </template>
    <!--    父组件的slots渲染透传-->
    <template #itemRender v-if="slots.itemRender">
      <slot name="itemRender"></slot>
    </template>

    <a-button :disabled="fileList.length >= maxCount">
      <UploadOutlined></UploadOutlined>
      上传
    </a-button>
    <span class="el-upload__tip" @click.stop="() => {}">
      <slot name="tip"></slot>
    </span>
  </a-upload>
</template>
<script setup>
  import {
    UploadOutlined,
    DeleteOutlined,
    FileTextOutlined,
    LoadingOutlined,
    PaperClipOutlined
  } from '@ant-design/icons-vue'
  import request from '@/utils/request'
  import { useMessage } from '@/hooks/message'

  const message = useMessage()
  const slots = useSlots()
  const emits = defineEmits(['update:modelValue'])
  const props = defineProps({
    modelValue: {
      type: Array,
      default: []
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
    fileSize: {
      type: Number,
      default: 5
    },
    checkSize: {
      type: Boolean,
      default: false
    },
    fileType: {
      type: Array,
      default: () => [
        '.pdf',
        'application/pdf',
        '.ppt',
        'application/vnd.ms-powerpoint',
        '.pptx',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        '.doc',
        'application/msword',
        '.docx',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        '.xlsx',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        '.xls',
        'application/vnd.ms-excel'
      ]
    },
    maxCount: {
      type: Number,
      default: 1
    }
  })
  const fileListBridge = ref([])
  const accept = computed(() => props.fileType.join(',') || undefined)
  const fileList = ref([])

  watch(
    () => fileList.value,
    (val) => {
      emits('update:modelValue', props.maxCount === 1 ? val[0]?.response : val)
    },
    {
      deep: true
    }
  )

  function beforeUpload(file) {
    const imgSize = file.size / 1024 / 1024 <= props.fileSize
    const imgType = props.fileType?.length ? props.fileType.includes(file.type) : true
    if (!imgType) {
      message.warning('上传文件不符合所需的格式！')
      return imgType
    }
    if (props.checkSize && !imgSize) {
      message.warning(`文件大小不能超过 ${props.fileSize}M！`)
      return imgSize
    }
    return file
  }

  function handleHttpRequest(param) {
    const uploadForm = new FormData()
    uploadForm.append('file', param.file)
    uploadForm.append('type', props.pathType)
    request({
      url: `${props.pathType}`,
      method: 'post',
      data: uploadForm
    })
      .then((res) => {
        param.onSuccess(res.data)
        fileList.value = fileList.value.map((f) =>
          f.uid !== param.file.uid
            ? f
            : {
                ...f,
                response: res.data
              }
        )
        message.success(res.msg ?? '上传成功')
      })
      .catch((err) => {
        message.error(err.msg ?? '上传失败')
        fileList.value = fileList.value.filter((f) => f.uid !== param.file.uid)
      })
  }
</script>
<style scoped lang="less">
  .el-upload__tip {
    padding-left: 8px;
    font-size: 12px;
    color: #86909c;
  }
</style>
