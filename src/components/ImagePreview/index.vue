<template>
  <div class="image-preview">
    <span @click="handlePreview">
      <slot><a-button type="link" v-bind="attrs">预览</a-button></slot>
    </span>
    <div style="display: none">
      <a-image-preview-group :preview="preview">
        <a-image v-for="(image, index) in props.images" :key="index" :src="image" />
      </a-image-preview-group>
    </div>
    <Teleport v-if="props.download" defer to="body">
      <div
        v-show="visible"
        :class="['download-202411211337', !props.images[props.current] ? 'disabled' : '']"
        @click="handleDownload(props.images[props.current])"
        ><DownloadOutlined
      /></div>
    </Teleport>
  </div>
</template>
<script name="ImagePreview" setup>
  import { DownloadOutlined } from '@ant-design/icons-vue'
  import { downloadByUrl } from '@/utils/other'

  defineOptions({
    inheritAttrs: false
  })
  const attrs = useAttrs()

  const props = defineProps({
    images: {
      type: Array,
      default: () => []
    },
    current: {
      type: Number,
      default: 0
    },
    download: {
      type: Boolean,
      default: true
    }
  })

  const visible = ref(false)
  const preview = computed(() => {
    return {
      visible: visible.value,
      current: props.current,
      onVisibleChange: (vis) => {
        visible.value = vis
      }
    }
  })

  // watch(visible, function (vis) {
  //   if (vis) {
  //     nextTick(() => {
  //       const dom = document.querySelector('.ant-image-preview-actions')
  //       debugger
  //       dom.style.display = 'none'
  //     })
  //   }
  // })
  function handlePreview() {
    visible.value = true
  }
  function handleDownload(url) {
    downloadByUrl(url)
  }
</script>
<style lang="less">
  .download-202411211337 {
    position: fixed;
    z-index: 9999;
    right: 380px;
    top: 0;
    padding: 12px;
    color: #fff;
    font-size: 18px;
    cursor: pointer;
    &.disabled {
      color: rgba(255, 255, 255, 0.25);
      pointer-events: none;
    }
    &:hover {
      background: rgba(0, 0, 0, 0.2);
    }
  }
</style>
