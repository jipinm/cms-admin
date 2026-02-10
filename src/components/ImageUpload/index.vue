<template>
  <div class="clearfix">
    <a-upload
      v-model:file-list="fileList"
      :customRequest="customRequest"
      list-type="picture-card"
      :beforeUpload="beforeUpload"
      :maxCount="props.maxCount"
      :accept="props.accept"
      :directory="props.directory"
      :multiple="props.maxCount <= 1 ? false : props.multiple"
      @preview="handlePreview"
    >
      <div v-if="fileList.length < props.maxCount">
        <PlusOutlined />
        <div style="margin-top: 8px">上传</div>
      </div>
    </a-upload>
    <div style="display: none">
      <a-image-preview-group
        :preview="{ visible, current, onVisibleChange: (vis) => (visible = vis) }"
      >
        <a-image v-for="(image, index) in fileList" :key="index" :src="getUrl(image)" />
      </a-image-preview-group>
    </div>
    <!-- <a-select style="display: none" mode="multiple" v-model:value="fileList" /> -->
  </div>
</template>
<script name="FilePicker" setup>
  import { PlusOutlined } from '@ant-design/icons-vue'
  import { useMessage, useMessageBox } from '@/hooks/message'
  import { uploadSDK } from '@/utils/uploadSDK'
  import { getSDKOptions } from '@/api/admin/oss'

  const emit = defineEmits(['update:value', 'update:loading', 'change'])

  defineOptions({
    inheritAttrs: false
  })

  const props = defineProps({
    value: {
      type: Array
    },
    size: {
      type: Number,
      default: 1024 * 1024 * 10
    },
    accept: {
      type: String,
      default: '.png,.jpg,.jpeg'
    },
    dir: {
      type: String,
      Required: true
    },
    multiple: {
      type: Boolean,
      default: true
    },
    directory: {
      type: Boolean,
      default: false
    },
    maxCount: {
      type: Number,
      default: 10
    }
  })

  // const fileList = ref(props.value ?? [])

  const visible = ref(false)
  const current = ref(0)
  let deleteFile = []
  let count = 0
  const cache = {}
  function customRequest(options) {
    emit('update:loading', true)
    return uploadSDK(props.dir, options.file, getSDKOptions)
      .then((res) => {
        const o = fileList.value.find((item) => item.originFileObj == options.file)
        options.onSuccess()
        // console.log('上传文件', bucket, fileName)
        // cache[o.uid] = res
        cache[o.uid] = {
          // 'fileUrl': props.dir + '/' + res.fileName,
          fileName: res.fileName,
          bucketName: res.bucketName,
          fileUrl: res.fileUrl
        }
        fileList.value = fileList.value
        // emit('update:loading', false)
      }, options.onError)
      .finally(() => {
        emit('update:loading', false)
      })
  }

  function beforeUpload(file, files) {
    const { size, name } = file
    count++
    if (size > props.size) {
      useMessage().error(
        `文件不能大于${Number(props.size / 1024 / 1024).toFixed(2)}MB，当前文件大小：${Number(size / 1024 / 1024).toFixed(2)}MB`
      )
      deleteFile.push(file)
      return false
    }
    const r = /\.[^.]+$/.exec(name.toLocaleUpperCase())
    if (!r || props.accept.toLocaleUpperCase().indexOf(r[0]) == -1) {
      useMessage().error(`文件格式仅支持${props.accept}，当前文件格式为：${r[0]}`)
      deleteFile.push(file)
      return false
    }
  }
  function getUrl(obj) {
    if (obj.url) {
      return obj.url
    } else if (obj.oss) {
      // console.log(`https://${obj.oss?.bucketName}.${import.meta.env.VITE_IMG_URL}/${obj.oss?.fileUrl}`)
      return `https://${obj.oss?.bucketName}.${import.meta.env.VITE_IMG_URL}/${obj.oss?.fileUrl}`
    } else {
      return obj.thumbUrl
    }
  }
  const fileList = computed({
    get() {
      return props.value ?? []
    },
    set(file) {
      if (count > 0) {
        let newFile = [...file]
        deleteFile.forEach((item) => {
          newFile = newFile.filter((val) => val.uid !== item.uid)
        })
        deleteFile = []
        count = 0
        emit('update:value', newFile)
      } else if (
        Array.isArray(file) &&
        file.every((itm) => itm.status == 'done' || itm.status == 'error')
      ) {
        nextTick(() => {
          if (file.length > 0) {
            console.log(file)
            const data = file.map((itm) => {
              return {
                ...itm,
                oss: cache[itm.uid]
              }
            })
            emit('update:value', data)
            emit('change', data)
            emit('input', data)
          } else {
            emit('update:value', null)
            emit('change', null)
            emit('input', null)
          }
        })
      }
    }
  })

  // watch(fileList, (file) => {
  //   if (count > 0) {
  //     let newFile = [...file]
  //     deleteFile.forEach((item) => {
  //       newFile = newFile.filter((val) => val.uid !== item.uid)
  //     })
  //     fileList.value = newFile
  //     deleteFile = []
  //     count = 0
  //   } else if (Array.isArray(file) && file.every((itm) => itm.status == 'done')) {
  //     if (file.length > 0) {
  //       const data = file.map((itm) => {
  //         return {
  //           ...itm,
  //           oss: cache[itm.uid]
  //         }
  //       })
  //       emit('update:value', data)
  //       emit('change', data)
  //       emit('input', data)
  //     } else {
  //       emit('update:value', null)
  //       emit('change', null)
  //       emit('input', null)
  //     }
  //   }
  // })

  function handlePreview(file) {
    visible.value = true
    current.value = fileList.value.indexOf(file)
  }

  // const changeFile = ({ fileList }) => {
  //   // emit('update:value', fileList)
  //   fileList.value = fileList
  // }
</script>
<style lang="less" scoped>
  .clearfix {
    &::after {
      display: table;
      content: '';
      clear: both;
    }
  }
  .ant-upload-select-picture-card i {
    font-size: 32px;
    color: #999;
  }

  .ant-upload-select-picture-card .ant-upload-text {
    margin-top: 8px;
    color: #666;
  }
</style>
