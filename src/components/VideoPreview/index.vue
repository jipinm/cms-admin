<!-- video预览组件，参考antdv的image组件 -->
<template>
  <div class="video-preview-wrapper">
    <!-- 缩略图区域 -->
    <div class="video-preview-thumbnail" @click="handlePreview">
      <video
        :src="videoUrl"
        class="video-thumbnail"
        :style="{ width: width, height: height }"
        preload="metadata"
      ></video>
      <div class="video-preview-mask">
        <div class="video-preview-icons">
          <PlayCircleOutlined />
        </div>
      </div>
    </div>

    <!-- 预览弹窗 -->
    <a-modal
      v-model:visible="previewVisible"
      :footer="null"
      :width="previewWidth"
      :centered="true"
      :destroyOnClose="true"
      @cancel="handleCancel"
      class="video-preview-modal"
    >
      <div class="video-preview-container">
        <video :src="videoUrl" controls autoplay class="video-preview" ref="videoRef"></video>
      </div>
    </a-modal>
  </div>
</template>

<script setup>
  import { ref, onBeforeUnmount } from 'vue'
  import { PlayCircleOutlined } from '@ant-design/icons-vue'

  const props = defineProps({
    videoUrl: {
      type: String,
      required: true
    },
    width: {
      type: String,
      default: '120px'
    },
    height: {
      type: String,
      default: '80px'
    },
    previewWidth: {
      type: [String, Number],
      default: '80%'
    }
  })

  const previewVisible = ref(false)
  const videoRef = ref(null)

  // 打开预览
  const handlePreview = () => {
    if (props.videoUrl) {
      previewVisible.value = true
    }
  }

  // 关闭预览
  const handleCancel = () => {
    previewVisible.value = false
    // 停止视频播放
    if (videoRef.value) {
      videoRef.value.pause()
    }
  }

  // 组件销毁前清理
  onBeforeUnmount(() => {
    if (videoRef.value) {
      videoRef.value.pause()
      videoRef.value.src = ''
      videoRef.value.load()
    }
  })
</script>

<style scoped>
  .video-preview-wrapper {
    display: inline-block;
    position: relative;
  }

  .video-preview-thumbnail {
    position: relative;
    cursor: pointer;
    overflow: hidden;
    border-radius: 4px;
  }

  .video-thumbnail {
    object-fit: cover;
    display: block;
  }

  .video-preview-mask {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: rgba(0, 0, 0, 0.45);
    opacity: 0;
    transition: opacity 0.3s;
  }

  .video-preview-thumbnail:hover .video-preview-mask {
    opacity: 1;
  }

  .video-preview-icons {
    font-size: 24px;
    color: #fff;
  }

  .video-preview-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
  }

  .video-preview {
    max-width: 100%;
    max-height: 80vh;
  }

  .video-preview-modal :deep(.ant-modal-body) {
    padding: 0;
    background-color: #000;
  }

  .video-preview-modal :deep(.ant-modal-close) {
    color: #fff;
  }
</style>
