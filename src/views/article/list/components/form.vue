<template>
  <FormWithDrawer
    :title="state.id ? '修 改' : '新 增'"
    :width="1200"
    v-model:open="visible"
    :model="state"
    :rules="dataRules"
    :formProps="{ labelCol: { style: { width: '100px' } }, layout: 'vertical' }"
    :drawerProps="{ maskClosable: false }"
    @ok="handleOk"
  >
    <a-form-item class="mb-[12px]" label="文章标题" name="title" validateFirst>
      <a-input
        :maxlength="500"
        v-model:value="state.title"
        placeholder="请输入文章标题"
        allowClear
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="文章内容" name="content" validateFirst>
      <Editor
        v-if="visible"
        height="500"
        showInfoMenu
        v-model:get-html="state.content"
        placeholder="请输入文章内容"
      ></Editor>
    </a-form-item>
    <!-- <a-form-item class="mb-[12px]" label="封面图片" name="imageUrl">
      <a-upload
        v-model:file-list="fileList"
        name="file"
        list-type="picture-card"
        class="avatar-uploader"
        :show-upload-list="false"
        :before-upload="beforeUpload"
      >
        <img v-if="state.imageUrl" :src="state.imageUrl" alt="avatar" />
        <div v-else>
          <loading-outlined v-if="uploading" />
          <plus-outlined v-else />
          <div class="ant-upload-text">上传</div>
        </div>
      </a-upload>
    </a-form-item> -->
    <a-row :gutter="16">
      <a-col :span="12">
        <a-form-item class="mb-[12px]" label="封面图片" name="imageUrl" validateFirst>
          <UploadImg v-model:modelValue="state.imageUrl"></UploadImg>
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item class="mb-[12px]" label="移动端封面" name="imageMobileUrl" validateFirst>
          <UploadImg v-model:modelValue="state.imageMobileUrl"></UploadImg>
        </a-form-item>
      </a-col>
    </a-row>
    <a-form-item class="mb-[12px]" label="视频地址" name="videoUrl">
      <a-input v-model:value="state.videoUrl" placeholder="请输入视频地址" allowClear />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="URL标识" name="slug" validateFirst>
      <a-input v-model:value="state.slug" :maxlength="100" placeholder="请输入URL标识" allowClear />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="文章摘要" name="summary">
      <a-textarea
        v-model:value="state.summary"
        :maxlength="500"
        :rows="3"
        placeholder="请输入文章摘要"
        allowClear
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="文章分类" name="categoryIds">
      <a-select
        v-model:value="state.categoryIds"
        mode="multiple"
        placeholder="请选择文章分类"
        :options="categoryOptions"
        allowClear
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="文章标签" name="tagIds">
      <a-select
        v-model:value="state.tagIds"
        mode="multiple"
        placeholder="请选择文章标签"
        :options="tagOptions"
        allowClear
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="状态" name="status">
      <a-radio-group v-model:value="state.status" :options="statusOptions" />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="排序" name="sort" validateFirst>
      <a-input
        v-model:value="state.sort"
        :min="-9999"
        :max="9999"
        :placeholder="'请输入'"
        allowClear
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="发布时间" name="publishTime" validateFirst>
      <a-date-picker
        v-model:value="state.publishTime"
        :placeholder="'请选择时间'"
        allowClear
        :showTime="{ format: 'HH:mm' }"
        format="YYYY-MM-DD HH:mm"
        value-format="YYYY-MM-DD HH:mm:ss"
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="SEO标题" name="seoTitle">
      <a-input v-model:value="state.seoTitle" placeholder="请输入SEO标题" allowClear />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="SEO关键词" name="seoKeywords">
      <a-input v-model:value="state.seoKeywords" placeholder="请输入SEO关键词" allowClear />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="SEO描述" name="seoDescription">
      <a-textarea
        v-model:value="state.seoDescription"
        :rows="3"
        placeholder="请输入SEO描述"
        allowClear
      />
    </a-form-item>
    <!-- <a-form-item class="mb-[12px]" label="文章属性">
      <a-space>
        <a-checkbox v-model:checked="state.isTop">置顶</a-checkbox>
        <a-checkbox v-model:checked="state.isHot">热门</a-checkbox>
        <a-checkbox v-model:checked="state.isCommentEnabled">允许评论</a-checkbox>
        <a-checkbox v-model:checked="state.isRecommend">推荐</a-checkbox>
      </a-space>
    </a-form-item> -->
  </FormWithDrawer>
</template>

<script setup name="ArticleForm">
  import { ref, reactive } from 'vue'
  import { formatDateByDayjs } from '@/utils/formatTime'
  // import { LoadingOutlined, PlusOutlined } from '@ant-design/icons-vue'
  import * as apis from '@/api/article'
  import Editor from '@/components/Editor'
  import { useMessage } from '@/hooks/message'
  import UploadImg from '@/components/Upload/UploadImg'
  import FormWithDrawer from '@/components/FormWithDrawer'

  const emit = defineEmits(['refresh'])
  const visible = ref(false)
  // const uploading = ref(false)
  const fileList = ref([])
  const categoryOptions = ref([])
  const tagOptions = ref([])

  const statusOptions = [
    { label: '启用', value: 1 },
    { label: '禁用', value: 0 }
  ]

  const props = defineProps({
    extraData: {
      type: Object,
      default: () => ({})
    }
  })

  const state = reactive({
    id: '',
    title: '',
    content: '',
    imageUrl: [],
    imageMobileUrl: [],
    videoUrl: '',
    slug: '',
    summary: '',
    categoryIds: [],
    tagIds: [],
    seoTitle: '',
    seoKeywords: '',
    seoDescription: '',
    sort: 0,
    status: 1,
    isTop: false,
    isHot: false,
    isCommentEnabled: true,
    isRecommend: false
  })

  const dataRules = ref({
    title: [
      {
        required: true,
        message: '文章标题不能为空',
        trigger: 'change'
      },
      {
        min: 2,
        max: 500,
        message: '长度在2到500个字符之间',
        trigger: 'change'
      }
    ],
    content: [
      {
        required: true,
        message: '文章内容不能为空',
        trigger: 'change'
      },
      {
        min: 10,
        message: '内容不能少于10个字符',
        trigger: 'change',
        transform: (htmlTxt) => {
          //计算文本长度
          const tempDom = document.createElement('span')
          tempDom.innerHTML = htmlTxt || ''
          return (tempDom.innerText || '-').trim()
        }
      }
    ],
    slug: [
      // {
      //   required: true,
      //   message: 'URL标识不能为空',
      //   trigger: 'change'
      // },
      {
        pattern: /^[a-z0-9-]+$/,
        message: '只能包含小写字母、数字和连字符',
        trigger: 'change'
      }
    ]
  })

  const getCategoryOptions = async () => {
    const { data } = await apis.getArticleCategoryList({ current: 1, size: 500 })
    categoryOptions.value = data.items.map((item) => ({ label: item.name, value: item.id }))
  }

  const getTagOptions = async () => {
    const { data } = await apis.getTagList({ current: 1, size: 500 })
    tagOptions.value = data.items.map((item) => ({ label: item.name, value: item.id }))
  }

  const openDialog = async (type, row) => {
    getCategoryOptions()
    getTagOptions()
    // 重置表单
    Object.assign(state, {
      id: '',
      title: '',
      content: '',
      imageUrl: [],
      imageMobileUrl: [],
      videoUrl: '',
      slug: '',
      summary: '',
      categoryIds: [],
      tagIds: [],
      seoTitle: '',
      seoKeywords: '',
      seoDescription: '',
      status: 1,
      sort: 0,
      isTop: false,
      isHot: false,
      isCommentEnabled: true,
      isRecommend: false
    })
    fileList.value = []

    visible.value = true
    if (type === 'edit') {
      state.id = row?.id
      await getArticleData(row?.id)
    }
  }

  const handleOk = async (cb) => {
    try {
      setTimeout(async () => {
        const params = {
          ...state,
          ...props.extraData
        }
        params.imageUrl = params.imageUrl?.map((item) => item?.url || item?.response?.url).join()
        params.imageMobileUrl = params.imageMobileUrl
          ?.map((item) => item?.url || item?.response?.url)
          .join()
        if (params.id) {
          await apis.updateArticle(params.id, {
            title: params.title,
            content: params.content,
            imageUrl: params.imageUrl,
            imageMobileUrl: params.imageMobileUrl,
            videoUrl: params.videoUrl,
            slug: params.slug,
            summary: params.summary,
            categoryIds: params.categoryIds,
            tagIds: params.tagIds,
            seoTitle: params.seoTitle,
            seoKeywords: params.seoKeywords,
            seoDescription: params.seoDescription,
            status: params.status,
            sort: params.sort - 0,
            publishTime: new Date(params.publishTime).getTime(),
            isTop: +params.isTop,
            isHot: +params.isHot,
            isCommentEnabled: +params.isCommentEnabled,
            isRecommend: +params.isRecommend
          })
          useMessage().success('修改成功')
        } else {
          await apis.addArticle({
            title: params.title,
            content: params.content,
            imageUrl: params.imageUrl,
            imageMobileUrl: params.imageMobileUrl,
            videoUrl: params.videoUrl,
            slug: params.slug,
            summary: params.summary,
            categoryIds: params.categoryIds,
            tagIds: params.tagIds,
            seoTitle: params.seoTitle,
            seoKeywords: params.seoKeywords,
            seoDescription: params.seoDescription,
            sort: params.sort - 0,
            publishTime: new Date(params.publishTime).getTime(),
            status: params.status,
            isTop: +params.isTop,
            isHot: +params.isHot,
            isCommentEnabled: +params.isCommentEnabled,
            isRecommend: +params.isRecommend
          })
          useMessage().success('添加成功')
        }
        visible.value = false
        emit('refresh')
        cb()
      }, 300)
    } catch (err) {
      console.error(err)
      cb()
    }
  }

  const getArticleData = async (id) => {
    try {
      const { data } = await apis.getArticleDetail(id)
      Object.assign(state, data)
      if (data?.imageUrl) {
        state.imageUrl = [{ url: data?.imageUrl }]
      } else {
        state.imageUrl = []
      }
      if (data?.imageMobileUrl) {
        state.imageMobileUrl = [{ url: data?.imageMobileUrl }]
      } else {
        state.imageMobileUrl = []
      }
      if (data?.categories && data?.categories.length) {
        state.categoryIds = data.categories.map((item) => item.category.id)
      }
      if (data?.tags && data?.tags.length) {
        state.tagIds = data.tags.map((item) => item.tag.id)
      }
      if (data?.publishTime) {
        state.publishTime = formatDateByDayjs(data.publishTime)
      }
    } catch (err) {
      console.error(err)
    }
  }

  // const beforeUpload = (file) => {
  //   const isImage = file.type.startsWith('image/')
  //   if (!isImage) {
  //     useMessage().error('只能上传图片文件!')
  //     return false
  //   }
  //   const isLt2M = file.size / 1024 / 1024 < 2
  //   if (!isLt2M) {
  //     useMessage().error('图片大小不能超过 2MB!')
  //     return false
  //   }
  //   uploading.value = true
  //   // 这里需要实现文件上传逻辑
  //   return false
  // }

  defineExpose({
    openDialog
  })
</script>

<style scoped>
  .avatar-uploader {
    :deep(.ant-upload) {
      width: 128px;
      height: 128px;
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
</style>
