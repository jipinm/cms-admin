<template>
  <div class="flex flex-col editor-wrapper" :style="styles">
    <Toolbar
      class="toolbar-wrapper"
      :editor="editorRef"
      :mode="mode"
      :defaultConfig="toolbarConfig"
    />
    <Editor
      class="flex-1 overflow-y-auto"
      :style="style"
      :mode="mode"
      :defaultConfig="state.editorConfig"
      v-model="state.editorVal"
      @onCreated="handleCreated"
      @onChange="handleChange"
    />
  </div>
</template>
<script setup name="wngEditor">
  import { Editor, Toolbar } from '@wangeditor-next/editor-for-vue'
  import { notification } from 'ant-design-vue'
  import '@wangeditor-next/editor/dist/css/style.css'
  import { reactive, shallowRef, watch, onBeforeUnmount } from 'vue'
  import { useMessage } from '@/hooks/message'

  // @ts-ignore

  import { useI18n } from 'vue-i18n'
  import { Session } from '@/utils/storage'
  import { addUnit } from '@/utils/other'
  import InfoMenu from './extended/infoMenu'

  const { t } = useI18n()

  const { proxy } = getCurrentInstance()

  // 定义父组件传过来的值
  const props = defineProps({
    // 是否禁用
    disable: {
      type: Boolean,
      default: () => false
    },
    style: {
      type: Object,
      default: () => ({
        //输入英文会换行
        wordWrap: 'break-word',
        wordBreak: 'break-all'
      })
    },
    // 内容框默认 placeholder
    placeholder: {
      type: String,
      default: ''
    },
    // https://www.wangeditor.com/v5/getting-started.html#mode-%E6%A8%A1%E5%BC%8F
    // 模式，可选 <default|simple>，默认 default
    mode: {
      type: String,
      default: () => 'default'
    },
    // 高度
    height: {
      type: String,
      default: () => '310'
    },
    // 宽度
    width: {
      type: String,
      default: () => 'auto'
    },
    // 双向绑定，用于获取 editor.getHtml()
    getHtml: String,
    // 双向绑定，用于获取 editor.getText()
    getText: String,
    // 上传图片地址
    uploadFileUrl: {
      type: String,
      default: `/api/admin/files/upload`
    },
    // 上传视频地址
    uploadVideoUrl: {
      type: String,
      default: `/api/admin/files/upload`
    },
    customUploadVideo: {
      type: Function,
      default: null
    },
    toolbarConfig: {
      type: Object,
      default: () => {
        return {
          insertKeys: { index: 28, keys: ['uploadImage'] }, // 插入菜单组，写菜单组 key 的值即可
          excludeKeys: ['group-image', 'group-video', 'insertVideo'] // 排除菜单组，写菜单组 key 的值即可]
        }
      }
    },
    useAbsolute: {
      type: Boolean,
      default: false
    },
    resFieldAbsolute: {
      type: String,
      default: 'absoluteUrl'
    },
    resFieldAbsoluteVideo: {
      type: String,
      default: 'absoluteUrl'
    },
    destroy: {
      //页面销毁前清除数据
      type: Boolean,
      default: true
    },
    maxImgSize: {
      type: Number,
      default: 5
    },
    maxLength: {
      type: Number,
      required: false
    },
    showInfoMenu: {
      //显示资讯列表
      type: Boolean,
      default: false
    }
  })

  // 定义子组件向父组件传值/事件
  const emit = defineEmits(['update:getHtml', 'update:getText'])

  // 定义上传需要的请求头信息
  const headers = computed(() => {
    return {
      // Authorization: 'Bearer ' + Session.get('token'),
      'TENANT-ID': Session.getTenant(),
      'TENANT-CODE': Session.getTenantCode()
    }
  })

  // 定义上传需要的字段信息
  const uploadAttr = reactive({
    fieldName: 'file',
    server: props.uploadFileUrl,
    headers: headers,
    maxFileSize: props.maxImgSize * 1024 * 1024, // 5M
    onError(file, err, res) {
      let message =
        file.size > props.maxImgSize * 1024 * 1024
          ? `上传图片大小不能超过 ${props.maxImgSize}M！`
          : '图片上传失败，请您重新上传！'
      notification.error({
        title: '温馨提示',
        message
      })
    },
    customInsert(res, insertFn) {
      if (res.data) {
        const _url = props.useAbsolute
          ? res.data[props.resFieldAbsolute] || res.data.url
          : res.data.url
        insertFn(_url.includes('http') ? _url : proxy.baseURL + _url)
      } else {
        useMessage().error(res.msg)
      }
    }
  })

  // 定义上传需要的字段信息
  const uploadVideoAttr = reactive({
    fieldName: 'file',
    server: props.uploadVideoUrl,
    headers: headers,
    maxFileSize: 100 * 1024 * 1024, // 50M
    maxNumberOfFiles: 5,
    onBeforeUpload(file) {
      console.log('upload video')
      console.log(file)
    },
    onError(file, err, res) {
      let message = file.size > 100 * 1024 * 1024 ? '上传视频大小不能超过100M！' : '上传视频失败！'
      if (
        err &&
        (err.message?.includes('Cannot add the duplicate file') ||
          err.message?.includes('You can only upload'))
      ) {
        message = '该视频正在上传中，请等待上传完成，再继续上传视频'
      } else if (err.message) {
        message = '上传视频失败，请您重新上传！\n' + err.message
      }
      notification.error({
        title: '温馨提示',
        // message: `上传视频大小不能超过150M！`,
        message,
        type: 'warning'
      })
    },
    customInsert(res, insertFn) {
      if (res.data) {
        const _url = props.useAbsolute
          ? res.data[props.resFieldAbsoluteVideo] || res.data.url
          : res.data.url
        insertFn(_url.includes('http') ? _url : proxy.baseURL + _url)
      }
    }
  })
  if (props.customUploadVideo) {
    uploadVideoAttr.customUpload = props.customUploadVideo
  }
  const editorRef = shallowRef()
  const state = reactive({
    editorConfig: {
      placeholder: props.placeholder,
      hoverbarKeys: {
        link: {
          menuKeys: ['editLink', 'unLink', 'viewLink', 'InfoMenu']
        }
      },
      MENU_CONF: {
        uploadImage: uploadAttr
        // uploadVideo: uploadVideoAttr
      },
      ...(props.maxLength ? { maxLength: props.maxLength } : {})
    },
    editorVal: props.getHtml
  })
  /* const toolbarConfig = {
  insertKeys: { index: 28, keys: ['uploadVideo', 'uploadImage'] }, // 插入菜单组，写菜单组 key 的值即可
  excludeKeys: ['group-image', 'group-video'] // 排除菜单组，写菜单组 key 的值即可]
} */
  const styles = computed(() => ({
    height: addUnit(props.height),
    width: addUnit(props.width),
    'z-index': 1000
  }))

  const infoMenuConf = {
    key: 'InfoMenu',
    index: 32,
    factory() {
      return new InfoMenu()
    }
  }

  // 编辑器回调函数
  const handleCreated = (editor) => {
    editorRef.value = editor
    const _keys = editor.getAllMenuKeys()
  }

  // 编辑器内容改变时
  const handleChange = (editor) => {
    emit('update:getHtml', editor.getHtml())
    emit('update:getText', editor.getText())
  }

  // 页面销毁时
  onBeforeUnmount(() => {
    const editor = editorRef.value
    if (editor == null) return
    if (props.destroy) {
      emit('update:getHtml', '')
      emit('update:getText', '')
    }
    editor.destroy()
  })

  // 监听是否禁用改变
  onMounted(() => {
    nextTick(() => {
      const editor = editorRef.value
      if (editor == null) return
      props.disable ? editor.disable() : editor.enable()
    })
  })

  // 组件销毁时，也及时销毁编辑器，重要！
  onBeforeUnmount(() => {
    const editor = editorRef.value
    if (editor == null) return
    editor.destroy()
  })

  // 监听双向绑定值改变，用于回显
  watch(
    () => props.getHtml,
    (val) => {
      state.editorVal = val
    },
    {
      deep: true
    }
  )
</script>
<style>
  .w-e-full-screen-container {
    z-index: 1011 !important;
  }
  .editor-wrapper {
    border: 1px solid #d9d9d9;
    border-radius: 2px;
    b,
    strong {
      font-weight: bold;
      span {
        font-weight: bold;
      }
    }
  }
  .toolbar-wrapper {
    border-bottom: 1px solid #d9d9d9;
    border-radius: 2px;
  }
</style>
