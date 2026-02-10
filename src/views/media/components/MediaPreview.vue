<!-- 支持视频、图片的预览，其它文件显示不支持预览 -->
<template>
  <div>
    <VideoPreview v-if="isVideo" :videoUrl="record.url" />

    <!-- 渐进加载图片 -->
    <Image
      v-else-if="isImage"
      :src="blurImageUrl"
      :preview="{
        src: record.url
      }"
    >
    </Image>
    <audio v-else-if="isAudio" :src="record.url" controls />
    <div v-else>不支持预览</div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import VideoPreview from '@/components/VideoPreview'
import { Image } from 'ant-design-vue'

const props = defineProps({
  record: {
    type: Object,
    required: true
  }
})

const isVideo = computed(() => {
  return props.record.mimeType.startsWith('video')
})
const isImage = computed(() => {
  return props.record.mimeType.startsWith('image')
})
const isAudio = computed(() => {
  return props.record.mimeType.startsWith('audio')
})

// 生成预览图片URL，添加resize参数
const blurImageUrl = computed(() => {
  if (!props.record.url) return ''

  // 检查URL是否已经包含查询参数
  const separator = props.record.url.includes('?') ? '&' : '?'
  return `${props.record.url}${separator}x-image-process=image/resize,w_150`
})

</script>
