<template>
  <div class="attachment">
    <ImagePreview v-if="isImage" :images="props.images"
      ><span class="field" :title="props.text"
        ><PaperClipOutlined class="mr-[8px]" /><span class="pr-[3px]">{{ props.text }}</span></span
      ></ImagePreview
    >
    <span v-else class="preivew" @click="handleDownload" :title="props.text"
      ><PaperClipOutlined class="mr-[8px]" /><span class="field pr-[3px]">{{
        props.text
      }}</span></span
    >
    <DownloadOutlined class="download" @click="handleDownload" />
  </div>
</template>
<script setup name="Attachment">
  import { PaperClipOutlined, DownloadOutlined } from '@ant-design/icons-vue'
  import ImagePreview from '@/components/ImagePreview'
  import { downloadByUrl } from '@/utils/other'

  const props = defineProps({
    images: {
      type: Array,
      default: () => []
    },
    text: {
      type: String,
      default: ''
    },
    imageExt: {
      type: String,
      default: '.png,.jpg,.jpeg'
    }
  })
  const isImage = computed(() => {
    if (props.images.length > 0) {
      const url = props.images[0]
      const r = /\.[^.]+$/.exec(url.toLocaleUpperCase())
      //   debugger
      return (
        r &&
        props.imageExt
          .toLocaleUpperCase()
          .split(',')
          .some((ext) => r[0].indexOf(ext) != -1)
      )
    } else {
      return false
    }
  })
  async function handleDownload(evt) {
    for (const url of props.images) {
      await downloadByUrl(url)
    }
  }
</script>
<style lang="less" scoped>
  .attachment {
    line-height: 22px;
    max-width: 100%;
    display: inline-flex;
    &:hover {
      background: rgba(0, 0, 0, 0.04);
      .download {
        display: block;
      }
      .preivew {
        max-width: calc(100% - 22px);
      }
    }
    // .field {
    //   display: inline-block;
    //   max-width: calc(100% - 22px);
    // }
    .preivew,
    .download {
      flex: 0 0 auto;
    }
    .image-preview,
    .preivew {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      cursor: pointer;
    }
    .download {
      display: none;
      width: 22px;
      padding: 2px;
    }
    .download:hover {
      color: rgba(0, 0, 0, 0.88);
      background-color: rgba(0, 0, 0, 0.06);
    }
  }
</style>
