<template>
  <FormWithModal
    :title="state.id ? '查看历史法律政策版本' : '修订法律政策'"
    width="80%"
    height="70%"
    v-model:open="visible"
    v-model="state"
    @ok="handleOk"
    :ok-button-props="{ style: { display: state.id ? 'none' : 'inline' } }"
  >
    <div v-if="!state.id">
      <a-form-item class="mb-[12px]" label="" name="content" validateFirst>
        <Editor
          height="500"
          showInfoMenu
          v-model:get-html="state.content"
          placeholder="请输入文章内容"
        />
      </a-form-item>
    </div>
    <div v-else>
      <div>
        <span>
          <a-tag color="blue"> 版本：{{ state.version }} </a-tag>
        </span>
        <span>
          <a-tag color="default">
            修改时间：{{ dayjs(state.createTime).format('YYYY-MM-DD HH:mm:ss') }}
          </a-tag>
        </span>
      </div>
      <div class="xian">
        <span>正文内容： </span>
      </div>
      <div v-html="content"> </div>
    </div>
  </FormWithModal>
</template>

<script setup name="BannerPositionForm">
  import dayjs from 'dayjs'

  import FormWithModal from '@/components/FormWithModal'
  import Editor from '@/components/Editor'
  import * as apis from '@/api/banner'
  import { useMessage } from '@/hooks/message'

  // 定义子组件向父组件传值/事件
  const emit = defineEmits(['refresh'])
  const visible = ref(false)
  const props = defineProps({
    extraData: {
      type: Object,
      default: () => ({})
    }
  })

  // 定义需要的数据
  const state = reactive({
    id: '',
    content: '',
    version: '',
    createTime: ''
  })

  const content = ref()

  // 打开弹窗
  const openDialog = async (type, row) => {
    // 重置表单
    state.id = ''
    state.content = ''
    state.version = ''
    state.createTime = ''

    visible.value = true
    if (type === 'edit') {
      state.id = 1
      state.content = row.content
      content.value = row.content

      state.version = row.version
      state.createTime = row.createTime
    } else {
      await getBannerPositionData()
    }
  }

  // 保存数据
  const handleOk = async (cb) => {
    try {
      const params = {
        ...state,
        ...props.extraData
      }
      if (params.id) {
        // await apis.updateBannerPosition(params.id, params)
        // useMessage().success('修改成功')
      } else {
        await apis.addStatute({
          title: params.title,
          content: params.content
        })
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

  /**
   * 获取banner位置数据
   * @param {number} id - banner位置ID
   */

  const getBannerPositionData = async () => {
    try {
      const { data } = await apis.getStatuteDetail()
      Object.assign(state, data)
      state.id = ''
    } catch (err) {
      console.error(err)
    }
  }

  // 暴露变量 只有暴漏出来的变量 父组件才能使用
  defineExpose({
    openDialog
  })
</script>

<style scoped>
  .xian {
    border-bottom: 1px solid #ccc;
    position: relative;
    padding: 10px;
    margin-bottom: 10px;

    span {
      position: absolute;
      top: 10px;
      left: 30px;
      background: #fff;
    }
  }
</style>
