<template>
  <div :class="['upload-image', { readonly: disabled, 'is-limit': fileList.length >= limit }]">
    <AUpload
      action="#"
      :disabled="disabled"
      name="imageUrl"
      :list-type="listType"
      class="avatar-uploader"
      :showUploadList="false"
      :before-upload="beforeUpload"
      :http-request="upload"
      :multiple="multiple"
      :fileList="fileList"
      :limit="limit"
    >
      <template v-slot:default>
        <i class="el-icon-plus"></i>
      </template>

      <template v-slot:file="{ file }">
        <div class="loading" v-loading="file.status === 'uploading'"></div>
        <img
          class="el-upload-list__item-thumbnail"
          v-if="file.status !== 'uploading' && ['picture-card', 'picture'].indexOf(listType) > -1"
          :src="file.url"
          alt=""
          :style="{ 'object-fit': 'contain' }"
        />
        <a class="el-upload-list__item-name" @click="handlePreview(file)">
          <i class="el-icon-document"></i>{{ file.name }}
        </a>
        <label class="el-upload-list__item-status-label">
          <i
            :class="{
              'el-icon-upload-success': true,
              'el-icon-circle-check': listType === 'text',
              'el-icon-check': ['picture-card', 'picture'].indexOf(listType) > -1
            }"
          ></i>
        </label>
        <i class="el-icon-close" v-if="!disabled" @click="handleRemove(file)"></i>
        <i class="el-icon-close-tip" v-if="!disabled">删除</i>
        <!--因为close按钮只在li:focus的时候 display, li blur后就不存在了，所以键盘导航时永远无法 focus到 close按钮上-->

        <span class="el-upload-list__item-actions" v-if="listType === 'picture-card'">
          <span
            class="el-upload-list__item-preview"
            v-if="handlePreview && listType === 'picture-card'"
            @click="handlePreview(file)"
          >
            <i class="el-icon-zoom-in"></i>
          </span>
          <span v-if="!disabled" class="el-upload-list__item-delete" @click="handleRemove(file)">
            <i class="el-icon-delete"></i>
          </span>
        </span>
      </template>
    </AUpload>

    <!-- <el-dialog v-model="dialogVisible">
      <img width="100%" :src="dialogImageUrl" alt="" />
    </el-dialog> -->
  </div>
</template>
<script setup name="Upload">
import { watch, ref } from 'vue'

import { Upload as AUpload } from 'ant-design-vue'

const genUid = () => Date.now() + Math.floor(Math.random() * 10000)

const props = defineProps({
  modelValue: {
    type: String
  },
  disabled: {
    type: Boolean,
    default: false
  },
  fit: {
    type: String,
    default: 'contain'
  },
  multiple: {
    type: Boolean,
    default: false
  },
  limit: {
    type: Number,
    default: 1
  },
  route: {
    required: true,
    type: String
  },
  listType: {
    type: String,
    default: 'picture-card'
  }
})

const emits = defineEmits(['change', 'update:modelValue'])

const fileList = ref([])

const initFileList = () => {
  const list = (props.value || '').split(',').filter((v) => v)
  const _fileList = []
  for (let i = 0; i < list.length; i++) {
    const url = list[i]
    const item = this.fileList.find((v) => v.url === url)
    if (item) {
      _fileList.push(item)
    } else {
      _fileList.push({
        uid: genUid(),
        url,
        name: url
      })
    }
  }
  fileList.value = fileList
}
watch(
  () => props.value,
  (v) => {
    initFileList(v)
  },
  { immediate: true }
)

const beforeUpload = (file) => {
  fileList.value.push({
    uid: file.uid,
    name: file.name,
    status: 'uploading'
  })
}
const upload = async ({ file }) => {
  let fd = new FormData()
  fd.append('file', file)

  // this.explainApi(fd, file)
  //   .then((res) => {
  //     const item = this.fileList.find((v) => v.uid === file.uid)
  //     item.url = res
  //     item.status = 'success'
  //   })
  //   .catch(() => {
  //     this.fileList = this.fileList.filter((v) => v.uid !== file.uid)
  //     this.$message.error('上传失败')
  //   })
  //   .finally(() => {
  //     this.onValueFeedback()
  //   })
}
// 触发数据变更
const onValueFeedback = () => {
  if (fileList.value.every((v) => !v.status || v.status === 'success')) {
    const value = fileList.value.map((v) => v.url).join(',')
    emits('update:modelValue', value)
    emits('change', value)
  }
}
const handleRemove = (file) => {
  fileList.value = fileList.value.filter((v) => v !== file)
  onValueFeedback()
}

const handlePreview = (file) => {}
//     }

//     handleClick(file) {
//       this.handlePreview && this.handlePreview(file)
//     },
//     handleRemove(file) {
//       this.fileList = this.fileList.filter((v) => v !== file)
//       this.onValueFeedback()
//     },
//     handlePreview(file) {
//       this.dialogVisible = true
//       this.dialogImageUrl = file.url
//     },
//   },
// }
</script>
<style lang="scss">
.upload-image {
  .loading {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
  }
  &.readonly {
    .el-upload {
      display: none;
    }
  }
  &.is-limit {
    .el-upload {
      display: none;
    }
  }
}
</style>
