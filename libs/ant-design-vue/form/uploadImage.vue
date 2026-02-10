<template>
  <div class="upload-box">
    <AUpload
      action="#"
      :id="uuid"
      :class="['upload', self_disabled ? 'disabled' : '', drag ? 'no-border' : '']"
      :multiple="false"
      :disabled="self_disabled"
      :show-file-list="false"
      :http-request="handleHttpUpload"
      :before-upload="beforeUpload"
      :on-success="uploadSuccess"
      :on-error="uploadError"
      :drag="drag"
      :accept="accept"
    >
      <template v-if="modelValue">
        <!-- 如果返回的是OSS 地址则不需要增加 baseURL -->
        <img :src="urlHasHttp ? modelValue : baseURL + modelValue" class="upload-image" />
        <div class="upload-handle" @click.stop>
          <!--          <div class="handle-icon" @click="editImg" v-if="!self_disabled">-->
          <!--            <el-icon :size="props.iconSize">-->
          <!--              <Edit/>-->
          <!--            </el-icon>-->
          <!--            <span v-if="!props.iconSize">修 改</span>-->
          <!--          </div>-->
          <div class="handle-icon" @click="imgViewVisible = true">
            <el-icon :size="props.iconSize">
              <ZoomIn />
            </el-icon>
            <span v-if="!props.iconSize">查看</span>
          </div>
          <div class="handle-icon" @click="deleteImg" v-if="!self_disabled">
            <el-icon :size="props.iconSize">
              <Delete />
            </el-icon>
            <span v-if="!props.iconSize">删除</span>
          </div>
        </div>
      </template>
      <template v-else>
        <div class="upload-empty" v-loading="loading">
          <slot name="empty">
            <el-icon>
              <Plus />
            </el-icon>
            <!-- <span>请上传图片</span> -->
          </slot>
        </div>
      </template>
    </AUpload>
    <div class="el-upload__tip">
      <slot name="tip">
        <div>上传图片只能是 JPG、PNG、BMP、JPEG 格式</div>
        <div>上传图片大小不能超过5MB</div>
      </slot>
    </div>
    <el-image-viewer
      :teleported="true"
      v-if="imgViewVisible"
      @close="imgViewVisible = false"
      :url-list="[urlHasHttp ? modelValue : baseURL + modelValue]"
    />
  </div>
</template>
<script setup name="UploadImage">
import { ref, computed, reactive } from 'vue'
// import { formContextKey, formItemContextKey } from 'ant-design-vue'
console.log('todo')

import ANotification from '../feedback/notification'

import { generateUUID } from '../utils'
import request from '@/utils/request'
// 接受父组件参数
const props = defineProps({
  modelValue: {
    type: String
  },
  uploadFileUrl: {
    type: String,
    default: '/admin/sys-file/upload'
  },
  baseURL: {
    type: String,
    default: ''
  },
  drag: {
    type: Boolean,
    default: true
  },
  disabled: {
    type: Boolean,
    default: false
  },
  fileSize: {
    type: Number,
    default: 5
  },
  fileType: {
    type: Array,
    default: () => ['image/jpeg', 'image/png', 'image/jpg', 'image/bmp']
  },
  height: {
    type: String,
    default: '150px'
  },
  width: {
    type: String,
    default: '150px'
  },
  borderRadius: {
    type: String,
    default: '8px'
  },
  dir: {
    type: String,
    default: ''
  },
  iconSize: {
    type: String,
    default: '16px'
  }
})

const accept = computed(() => props.fileType?.join(',') || '')
const urlHasHttp = computed(() => props.modelValue?.includes('http'))

const loading = ref(false)
// 生成组件唯一id
const uuid = ref('id-' + generateUUID())

// 查看图片
const imgViewVisible = ref(false)
// 获取 el-form 组件上下文
// const formContext = inject(formContextKey, void 0)
const formContext = reactive({})
// 获取 el-form-item 组件上下文
// const formItemContext = inject(formItemContextKey, void 0)
const formItemContext = reactive({})
// 判断是否禁用上传和删除
const self_disabled = computed(() => {
  return props.disabled || formContext?.disabled || loading.value
})

/**
 * @description 图片上传
 * @param options upload 所有配置项
 * */

const emit = defineEmits(['update:modelValue'])

const handleHttpUpload = async (options) => {
  let formData = new FormData()
  formData.append('file', options.file)
  formData.append('dir', props.dir)
  try {
    const { data } = await request({
      url: props.uploadFileUrl,
      method: 'post',
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      data: formData
    })
    emit('update:modelValue', data.url)
    // 调用 el-form 内部的校验方法（可自动校验）
    formItemContext?.prop && formContext?.validateField([formItemContext.prop])
  } catch (error) {
    options.onError(error)
  }
}

/**
 * @description 删除图片
 * */
const deleteImg = () => {
  emit('update:modelValue', '')
}

/**
 * @description 编辑图片
 * */
// const editImg = () => {
//   const dom = document.querySelector(`#${uuid.value} .el-upload__input`)
//   dom && dom.dispatchEvent(new MouseEvent('click'))
// }

/**
 * @description 文件上传之前判断
 * @param rawFile 选择的文件
 * */
const beforeUpload = (rawFile) => {
  loading.value = true
  const imgSize = rawFile.size / 1024 / 1024 < props.fileSize
  const imgType = props.fileType.includes(rawFile.type)
  if (!imgType)
    ANotification({
      title: '温馨提示',
      message: '上传图片不符合所需的格式！',
      type: 'warning'
    })
  if (!imgSize)
    setTimeout(() => {
      ANotification({
        title: '温馨提示',
        message: `上传图片大小不能超过 ${props.fileSize}M！`,
        type: 'warning'
      })
    }, 0)
  return imgType && imgSize
}

/**
 * @description 图片上传成功
 * */
const uploadSuccess = () => {
  ANotification({
    title: '温馨提示',
    message: '图片上传成功！',
    type: 'success'
  })
  loading.value = false
}

/**
 * @description 图片上传错误
 * */
const uploadError = () => {
  ANotification({
    title: '温馨提示',
    message: '图片上传失败，请您重新上传！',
    type: 'error'
  })
  loading.value = false
}
</script>

<style scoped lang="scss">
.is-error {
  .upload {
    :deep(.el-upload),
    :deep(.el-upload-dragger) {
      border: 1px dashed var(--el-color-danger) !important;

      &:hover {
        border-color: var(--el-color-primary) !important;
      }
    }
  }
}

:deep(.disabled) {
  .el-upload,
  .el-upload-dragger {
    cursor: not-allowed !important;
    background: var(--el-disabled-bg-color);
    border: 1px dashed var(--el-border-color-darker) !important;

    &:hover {
      border: 1px dashed var(--el-border-color-darker) !important;
    }
  }
}

.upload-box {
  .no-border {
    :deep(.el-upload) {
      border: none !important;
    }
  }

  :deep(.upload) {
    .el-upload {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: v-bind(width);
      height: v-bind(height);
      overflow: hidden;
      border: 1px dashed var(--el-border-color-darker);
      border-radius: v-bind(borderRadius);
      transition: var(--el-transition-duration-fast);

      &:hover {
        border-color: var(--el-color-primary);

        .upload-handle {
          opacity: 1;
        }
      }

      .el-upload-dragger {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        padding: 0;
        overflow: hidden;
        background-color: transparent;
        border: 1px dashed var(--el-border-color-darker);

        //border-radius: v-bind(borderRadius);
        &:hover {
          border: 1px dashed var(--el-color-primary);
        }
      }

      .el-upload-dragger.is-dragover {
        background-color: var(--el-color-primary-light-9);
        border: 2px dashed var(--el-color-primary) !important;
      }

      .upload-image {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }

      .upload-empty {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        line-height: 30px;
        color: var(--el-color-info);

        .el-icon {
          font-size: 28px;
          color: var(--el-text-color-secondary);
        }
      }

      .upload-handle {
        position: absolute;
        top: 0;
        right: 0;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        cursor: pointer;
        background: rgb(0 0 0 / 60%);
        opacity: 0;
        transition: var(--el-transition-duration-fast);

        .handle-icon {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 0 6%;
          color: aliceblue;

          .el-icon {
            margin-bottom: 40%;
            font-size: 130%;
            line-height: 130%;
          }

          span {
            font-size: 85%;
            line-height: 85%;
          }
        }
      }
    }
  }

  .el-upload__tip {
    line-height: 18px;
    text-align: left;
    color: #a8a8a8;
  }
}
</style>
