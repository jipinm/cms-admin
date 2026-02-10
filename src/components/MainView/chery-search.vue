<template name="Search">

  <a-form
    class="dms-search"
    :model="queryForm"
    layout="vertical"
    @finish="onFinish"
    @finish-failed="onFinishFailed"
    ref="queryRef"
  >
    <a-row gutter="24">
      <!-- gutter属性为表单项之间的间隔 为像素值，通常选用16+8n -->
      <template v-for="(item, index) in props.column" :key="item.dataIndex">
        <a-col :span="6" v-if="item.isSearch" >
          <a-form-item
            v-show="showItemList[index]"
            :label="item.title"
          >
            <CheryInput
              v-if="item.type == 'input'"
              :label="item.title"
              v-model="queryForm[item.dataIndex]"
            />

            <CherySelect
              v-if="item.type == 'select'"
              :label="item.title"
              v-model="queryForm[item.dataIndex]"
              :options="item.options"
            />

            <CheryDate
              v-if="item.type == 'date' || item.type == 'rangeDate'"
              :picker=item.type
              v-model="queryForm[item.dataIndex]"
            />

            <SingleDate
              v-if="item.type == 'singleDate'"
              v-model="queryForm[item.dataIndex]"
            />

            <CherySwitch
            v-if="item.type == 'boolean'"
            v-model="queryForm[item.dataIndex]" />
          </a-form-item>
        </a-col>
      </template>
    </a-row>
    <a-row type="flex" justify="end">
          <a-button @click="addQuery" class="btn"
            v-if="props.btnList.add" type="primary">新增<PlusOutlined /></a-button>
          <a-upload
            v-if="props.btnList.importTemp"
            :action="'dealerAnnualPickupTargets/import'"
            ref="uploadRef"
            class="upload-demo"
            :before-upload="beforeUpload"
          >
            <!-- template标签导致按钮无显示 -->
            <a-button type="default" :icon="Download" class="btn">上传文件<UploadOutlined/></a-button>
          </a-upload>
          <a-button @click="downloadQuery" class="btn"
            v-if="props.btnList.down" type="default">导出记录<DownloadOutlined/></a-button>
          <a-button @click="downloadTemplateQuery" class="btn"
            v-if="props.btnList.template" type="default">下载模板<DownloadOutlined/></a-button>

          <a-button @click="query" class="btn"
            v-if="props.btnList.list" :icon="Search" type="primary">查询<SearchOutlined/></a-button>
          <a-button @click="resetQuery" class="btn"
            :icon="Refresh" type="primary" ghost>重置<RedoOutlined /></a-button>
          <a-button class="btn grayGreen" type="primary" @click=handleExpend v-if="showExpendBtn">
            展开
            <PlusOutlined v-if="expend===true"/>
            <MinusOutlined v-else/>
          </a-button>
    </a-row>


    <!-- <a-button @click="uploadQuery" type="danger" :icon="Upload">删除更换</a-button> -->
  </a-form>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import CheryInput from './components/form/chery-input.vue'
import CherySelect from './components/form/chery-select.vue'
import CheryDate from './components/form/chery-date.vue'
import CherySwitch from './components/form/chery-switch.vue'
import SingleDate from './components/form/chery-singleDate.vue'
import {
  DownloadOutlined,
  SearchOutlined,
  UploadOutlined,
  RedoOutlined,
  PlusOutlined,
  MinusOutlined,

} from '@ant-design/icons-vue'
import { message, Modal } from 'ant-design-vue'



const showItemList = ref([]);
onMounted(() => {
  let showCount = 0;
  let searchCount = 0
  props.column.map((item, index) => {
    if (item.isSearch) {
      searchCount++;
      if (showCount < showNum) {
        showItemList.value.push(true)
        showCount++

      } else {
        showItemList.value.push(false)
      }
    } else {
      showItemList.value.push(null)
    }

  })
  if (searchCount > showNum) showExpendBtn.value = true;
})

const showNum = 4;
const expend = ref(true);
const showExpendBtn = ref(false);
const props = defineProps({
  column: {
    type: Array,
    default: () => {
      return []
    }
  },
  btnList: {
    type: Object,
    default: () => {
      return {
        list: true,
        add: false,
        down: false,
        template: false,
        importTemp: false
      }
    }
  }
})


const handleExpend = () => {
  expend.value = !expend.value;
  let count = 0;
  showItemList.value.forEach((item, index) => {
    let i = index;
    if (item !== null) {

      showItemList.value[i] = !showItemList.value[i]
      // 无效
      // item=!item
    }
  })
  let index = 0
  while (count < showNum) {
    if (showItemList.value[index] !== null) {
      showItemList.value[index] = true;
      count++;
    }
    index++;

  }
  console.log('handleExpend', showItemList.value)
};


const downloadQuery = () => {
  Modal.confirm({
    title: '系统提示',
    content: '确定要导出数据吗？',
    okText: '确定',
    cancelText: '取消',
    onCancel: () => {
      message.info('取消导出')
    },
    onOk: () => {
      emit('downloadQuery')
    }
  })
}
const downloadTemplateQuery = () => {
  Modal.confirm({
    title: '系统提示',
    content: '确定要下载模板吗？',
    okText: '确定',
    cancelText: '取消',
    onCancel: () => {
      message.info('取消下载')
    },
    onOk: () => {
      emit('downloadTemp')
    }
  })
}
const beforeUpload = (file) => {
  Modal.confirm({
    title: '系统提示',
    content: '确定要上传文件吗？',
    okText: '确定',
    cancelText: '取消',
    onCancel: () => {
      message.info('取消上传')
    },
    onOk: () => {
      emit('importTemp', file)
    }
  })
  return false
}
const uploadQuery = () => { }

const queryForm = defineModel()

const queryRef = ref()

const emit = defineEmits([
  'query',
  'resetQuery',
  'addQuery',
  'downloadQuery',
  'uploadQuery',
  'downloadTemplate',
  'importTemplate'
])

const query = () => {
  emit('query')
}

const resetQuery = () => {
  queryRef.value.resetFields()
  emit('resetQuery')
}

const addQuery = () => {
  emit('addQuery')
}
</script>

<style scoped>
  .dms-search {
    margin-bottom: 10px;
  }
  .btn{
    margin-left: 10px;
  }
  .grayGreen{
    background-color: #06B5A0;
    border-color: #06B5A0;
    &:hover, &:focus {
      background-color: #06B5A0;
      border-color:#06B5A0;
    }
  }

</style>
