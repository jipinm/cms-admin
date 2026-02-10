<template>
  <FormWithModal
    :title="state.id ? '修 改' : '新 增'"
    width="800px"
    :model="state"
    :rules="dataRules"
    v-model:open="visible"
    :formProps="{ labelCol: { style: { width: 'auto' } } }"
    :modalProps="{ maskClosable: false }"
    @ok="handleOk"
  >
    <a-form-item class="mb-[12px]" label="配置标题" name="title" validateFirst>
      <a-input
        :maxlength="500"
        v-model:value="state.title"
        placeholder="请输入Banner标题"
        allowClear
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="配置分类" name="positionId" validateFirst>
      <a-select
        v-model:value="state.positionId"
        :options="positionOptions"
        placeholder="请选择配置分类"
        allowClear
        showSearch
        :filterOption="filterOption"
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" name="image" validateFirst>
      <template #label>
        图片地址
        <a-tooltip>
          <template #title>
            图片过大？可以前往
            <a
              href="https://tinify.cn/"
              target="_blank"
              style="color: #1890ff; text-decoration: underline"
              >TinyPNG</a
            >
            压缩图片
          </template>
          <InfoCircleOutlined style="margin-left: 4px; color: gray" />
        </a-tooltip>
      </template>
      <UploadImg v-model:modelValue="state.image"></UploadImg>
    </a-form-item>
    <a-form-item class="mb-[12px]" label="移动端图片地址" name="imageMobile" validateFirst>
      <UploadImg v-model:modelValue="state.imageMobile"></UploadImg>
    </a-form-item>
    <a-form-item class="mb-[12px]" label="视频地址" name="video" validateFirst>
      <UploadVideo v-model:modelValue="state.video"></UploadVideo>
    </a-form-item>
    <a-form-item class="mb-[12px]" label="链接地址" name="url" validateFirst>
      <a-input :maxlength="255" v-model:value="state.url" placeholder="请输入链接地址" allowClear />
    </a-form-item>
    <a-form-item
      class="mb-[12px]"
      label="排序"
      name="sort"
      validateFirst
      tooltip="排序值越小越靠前"
    >
      <a-input-number
        v-model:value="state.sort"
        :min="-99999"
        :max="99999"
        placeholder="请输入排序"
      />
    </a-form-item>
    <a-form-item
      class="mb-[12px]"
      label="发布时间"
      name="publishTime"
      validateFirst
      tooltip="发布时间越晚越靠前"
    >
      <a-date-picker
        v-model:value="state.publishTime"
        placeholder="请选择发布时间"
        allowClear
        :showTime="{ format: 'HH:mm' }"
        format="YYYY-MM-DD HH:mm"
        value-format="YYYY-MM-DD HH:mm:ss"
      />
    </a-form-item>
    <a-form-item class="mb-[12px]" label="自定义json" name="jsondef" validateFirst>
      <a-textarea v-model:value="state.jsondef" :rows="4" placeholder="请输入自定义json" />
    </a-form-item>

    <a-form-item class="mb-[12px]" label="状态" name="status" validateFirst>
      <a-radio-group
        v-model:value="state.status"
        :options="status_type"
        optionType="button"
        button-style="solid"
      >
      </a-radio-group>
    </a-form-item>
  </FormWithModal>
</template>

<script setup name="BannerForm">
  import FormWithModal from '@/components/FormWithModal'
  import * as apis from '@/api/banner'
  import { formatDateByDayjs } from '@/utils/formatTime'
  import UploadImg from '@/components/Upload/UploadImg'
  import UploadVideo from '@/components/Upload/UploadVideo'
  import { useMessage } from '@/hooks/message'
  import { InfoCircleOutlined } from '@ant-design/icons-vue'

  // 定义子组件向父组件传值/事件
  const emit = defineEmits(['refresh'])
  const status_type = [
    { label: '启用', value: 1 },
    { label: '停用', value: 0 }
  ]
  const visible = ref(false)
  const positionOptions = ref([])

  const props = defineProps({
    extraData: {
      type: Object,
      default: () => ({})
    }
  })

  // 定义需要的数据
  const state = reactive({
    id: '',
    title: '',
    image: [],
    imageMobile: [],
    video: [],
    url: '',
    sort: 0,
    positionId: undefined,
    status: 1,
    publishTime: null,
    jsondef: null
  })

  // 下拉框搜索过滤
  const filterOption = (input, option) => {
    return option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0
  }
  // 定义校验规则
  const dataRules = ref({
    title: [
      {
        required: true,
        message: 'Banner标题不能为空',
        trigger: 'blur'
      }
    ],
    positionId: [
      {
        required: true,
        message: '请选择Banner位置',
        trigger: 'change'
      }
    ],
    status: [
      {
        required: true,
        message: '请选择状态',
        trigger: 'change'
      }
    ],
    jsondef: [
      {
        trigger: 'blur',
        validator: (_rule, value) => {
          try {
            if (!value || !value.trim() || JSON.parse(value)) {
              return Promise.resolve()
            }
          } catch (error) {
            return Promise.reject('json格式不正确')
          }
        }
      }
    ]
  })

  // 获取Banner位置列表
  const getBannerPositions = async () => {
    try {
      const res = await apis.getBannerPositionList({ size: 500, current: 1 })
      const { data } = res
      if (data && data.items) {
        positionOptions.value = data.items.map((item) => ({
          label: item.name,
          value: item.id
          // disabled: item.status !== 1
        }))
      }
    } catch (err) {
      console.error(err)
    }
  }

  // 打开弹窗
  const openDialog = async (type, row, defaultPositionId) => {
    // 重置表单
    state.id = ''
    state.title = ''
    state.image = []
    state.imageMobile = []
    state.video = []
    state.url = ''
    state.sort = 0
    state.positionId = undefined
    state.status = 1
    state.publishTime = null
    state.jsondef = null

    // 获取Banner位置列表
    await getBannerPositions()

    visible.value = true
    if (type === 'edit') {
      state.id = row?.id
      apis.getBannerDetail(row?.id).then((res) => {
        Object.assign(state, res.data)
        if (res?.data?.image) {
          state.image = [{ url: res?.data?.image }]
        } else {
          state.image = []
        }
        // 处理视频格式
        if (res?.data?.video) {
          state.video = [{ url: res?.data?.video }]
        } else {
          state.video = []
        }
        if (res?.data?.imageMobile) {
          state.imageMobile = [{ url: res?.data?.imageMobile }]
        } else {
          state.imageMobile = []
        }
        // 处理发布时间格式
        if (res?.data?.publishTime) {
          state.publishTime = formatDateByDayjs(res.data.publishTime)
        }
      })
    } else if (type === 'add' && defaultPositionId) {
      // 新增时自动选中传入的分类ID
      state.positionId = defaultPositionId
    }
  }

  // 保存数据
  const handleOk = async (cb) => {
    try {
      const params = {
        ...state,
        ...props.extraData
      }

      // 处理日期格式
      if (params.publishTime) {
        params.publishTime = new Date(params.publishTime).getTime()
      }

      // 处理图片和视频格式
      params.image = params.image?.map((item) => item?.url || item?.response?.url).join()
      params.video = params.video?.map((item) => item?.url || item?.response?.url).join()
      params.imageMobile = params.imageMobile
        ?.map((item) => item?.url || item?.response?.url)
        .join()

      if (params.id) {
        await apis.updateBanner(params.id, params)
        useMessage().success('修改成功')
      } else {
        await apis.addBanner(params)
        useMessage().success('添加成功')
      }
      visible.value = false
      emit('refresh')
    } catch (err) {
      console.error(err)
    } finally {
      cb()
    }
  }

  // 暴露变量 只有暴漏出来的变量 父组件才能使用
  defineExpose({
    openDialog
  })
</script>

<style scoped></style>
