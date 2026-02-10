<!--
 * @Date: 2024-11-05 08:10:43
 * @LastEditTime: 2024-11-20 15:52:48
 * @FilePath: /core-ui/src/components/Editor/components/InsertInfoImg.vue
 * @Description: 插入组件
-->
<template>
  <el-dialog
    title="插入组件"
    v-model="visible"
    v-if="isDomRender"
    append-to-body
    :before-close="hide"
    v-bind="$attrs"
    width="600"
    :close-on-click-modal="false"
  >
    <el-form ref="formRef" :rules="rules" :model="formData" label-width="auto">
      <el-form-item label="插入类型" prop="insertType">
        <el-select
          v-model="formData.insertType"
          placeholder="请选择类型"
          class="mr8"
          style="width: 300px !important"
        >
          <el-option
            v-for="item in insertTypeList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="占位文案" prop="text" v-if="formData.insertType === 'word'">
        <el-input
          v-model.trim="formData.text"
          placeholder="请输入"
          maxlength="200"
          style="width: 300px !important"
        ></el-input>
      </el-form-item>
      <el-form-item label="占位图" prop="absoluteUrl" v-if="formData.insertType === 'image'">
        <UploadImg
          v-model:imageUrl="formData.absoluteUrl"
          v-model:absoluteUrl="formData.absoluteUrl"
          :limit="1"
          :fileSize="2"
        >
          <template #tip>
            <div class="font12 color-info">支持JPG、PNG、JPEG、WEBP格式，图片大小在2M之内</div>
          </template>
        </UploadImg>
      </el-form-item>
      <el-form-item label="APP跳转类型" prop="linkUrl">
        <LinkTypeSelector
          v-model="formData.linkUrl"
          v-model:linkName="formData.linkName"
          v-model:carIntroduction="carIntroduction"
          :pathList="pathList"
          :newsTypeList="newsTypeList"
          :marketingList="marketingList"
          isVertical
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="hide">取消</el-button>
      <el-button type="primary" @click="handleConfirm">确定</el-button>
    </template>
  </el-dialog>
</template>
<script setup name="InsertInfoImg">
import { useDialog } from '@/hooks/useDialog'
import LinkTypeSelector from '@/components/LinkTypeSelector'
import { useLinkType } from '@/components/LinkTypeSelector/useLinkType'
import { LINK_TYPE_PATH } from '@/components/LinkTypeSelector/linkTypeConstants'
import { useValidateUrl } from '@/components/LinkTypeSelector/validateUrl'

import { getMarketingProducts } from '@/api/marketing/marketingProduct'
import { allNewsTypes, getJumpType } from '@/api/community/bannerChart'
import { getDicts } from '@/api/admin/dict'
import { deepClone } from '@/utils/other'

onMounted(() => {
  getPathList()
  getNewsTypes()
  getMarketing()
})

const emits = defineEmits(['confirm'])

const { show: _show, hide: _hide, visible, isDomRender } = useDialog()

const insertTypeList = [
  { label: '文字', value: 'word' },
  { label: '图片', value: 'image' }
]

const formRef = ref(null)
const pathList = ref([])
const newsTypeList = ref([])
const marketingList = ref([])
const carIntroduction = ref('')
const formData = reactive({
  insertType: 'word',
  text: '',
  absoluteUrl: '',
  linkUrl: '',
  linkName: LINK_TYPE_PATH
})

// 使用组合式函数
const { isPath, isDetails, isList, isActivity, showCarMarket, isGoods } = useLinkType(formData)

const validateUrl = useValidateUrl({
  isPath,
  isActivity,
  isDetails,
  isList,
  isGoods,
  showCarMarket,
  carIntroduction
})

const rules = reactive({
  insertType: [{ required: true, message: '请选择类型', trigger: 'change' }],
  text: [{ required: true, message: '请输入占位文案', trigger: 'blur' }],
  absoluteUrl: [{ required: true, message: '请上传图片', trigger: 'blur' }],
  linkUrl: [{ required: true, validator: validateUrl, trigger: 'blur' }]
})

const getPathList = async () => {
  const { data } = await getDicts('news_page_redirection')
  pathList.value = data
}

const getNewsTypes = async () => {
  const { data } = await allNewsTypes()
  newsTypeList.value = data?.map((item) => ({
    label: item.title,
    value: item.id
  }))
}

const getMarketing = async () => {
  const { data } = await getMarketingProducts()
  marketingList.value = data
    ?.map((item) => ({
      label: item.carTypeName,
      value: item.detailsAppPath
    }))
    ?.filter((item) => item.value)
}

const handleConfirm = () => {
  formRef.value.validate().then(() => {
    const copyFormData = deepClone(formData)
    if (showCarMarket.value) {
      copyFormData.linkUrl = carIntroduction.value
    }
    const { linkName } = copyFormData

    getJumpType(linkName).then((res) => {
      copyFormData.jumpType = res.data
      emits('confirm', copyFormData)
    })

    hide()
  })
}

const show = () => {
  _show()
  nextTick(() => {
    init()
  })
}

const init = () => {
  formRef.value.resetFields()
}

const hide = () => {
  _hide()
  nextTick(() => {
    formRef.value?.resetFields()
    formData.linkName = LINK_TYPE_PATH
  })
}

defineExpose({
  show
})
</script>
