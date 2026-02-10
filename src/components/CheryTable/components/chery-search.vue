<template name="cherySearch">
  <!-- 传入表单说明文字 -->
  <slot name="searchInfo"></slot>
  <a-form
    class="chery-search"
    :model="searchForm0"
    :layout="props.layout"
    ref="queryRef"
    style="margin-bottom: 12px"
  >
    <a-row :gutter="[16, 16]">
      <!-- gutter属性为表单项之间的间隔 为像素值，通常选用16+8n -->
      <template class="ItemList" v-for="(item, index) in props.column" :key="item.dataIndex">
        <a-col :span="item.span ? item.span : 6" v-if="item.isSearch && showItemList[item.title]">
          <a-form-item v-show="showItemList[item.title]" :rules="item.rules ?? []" class="formItem">
            <component
              v-if="item.isCustome"
              :is="item.component"
              v-model:value="searchForm0[item.dataIndex]"
              v-bind="item.attrs(searchForm0)"
              v-on="item.ons(searchForm0, emit)"
              :disabled="item.disabled"
            />
            <cheryInput
              v-else
              :type="item.type"
              :label="item.title"
              :format="item.format"
              :options="item.options"
              :searchKey="item.dataIndex"
              v-model="searchForm0[item.dataIndex]"
              @enterUp="handleEnter"
            />
          </a-form-item>
        </a-col>
      </template>
      <a-col
        type="flex"
        :class="['lastItem', !expend && props.column.length % 4 == 0 ? 'floatBtn' : '']"
      >
        <a-button type="text" @click="handleExpend" v-if="showExpendBtn">
          {{ expend ? '展开' : '收起' }}
          <DownOutlined class="expendIcon" v-if="expend === true" />
          <UpOutlined class="expendIcon" v-else />
        </a-button>
        <a-button @click="resetQuery" class="btn resetBtn"
          >重置
          <!-- <RedoOutlined /> -->
        </a-button>
        <a-button @click="query" type="primary" :loading="props.loading" class="btn"
          >查询
          <!-- <SearchOutlined /> -->
        </a-button>
      </a-col>
      <!-- <slot name="btnList">
        <a-col
          type="flex"
          :class="['lastItem', !expend && props.column.length % 4 == 0 ? 'floatBtn' : '']"
        >
          <a-button type="text" @click="handleExpend" v-if="showExpendBtn">
            展开
            <DownOutlined v-if="expend === true" />
            <UpOutlined v-else />
          </a-button>
          <a-button @click="query" class="btn" :icon="Search" type="primary">查询</a-button>
          <a-button @click="resetQuery" class="btn" :icon="Refresh" type="primary" ghost
            >重置</a-button
          >
        </a-col>
      </slot> -->
    </a-row>

    <!-- <slot name="btnList">
          <a-row type="flex" justify="end">
            <a-button type="text" @click=handleExpend v-if="showExpendBtn">
            展开
            <DownOutlined v-if="expend===true"/>
            <UpOutlined v-else/>
            </a-button>
            <a-button @click="query" class="btn"
              :icon="Search" type="primary">查询<SearchOutlined/></a-button>
            <a-button @click="resetQuery" class="btn"
            :icon="Refresh" type="primary" ghost>重置<RedoOutlined /></a-button>
          </a-row>
      </slot> -->

    <!-- <a-button @click="uploadQuery" type="danger" :icon="Upload">删除更换</a-button> -->
  </a-form>
</template>

<script setup>
  import { ref, onMounted } from 'vue'
  import cheryInput from './form/chery-input.vue'
  import { SearchOutlined, RedoOutlined, DownOutlined, UpOutlined } from '@ant-design/icons-vue'

  const props = defineProps({
    expendable: {
      type: Boolean,
      default: () => {
        return true
      }
    },
    column: {
      type: Array,
      default: () => {
        return []
      }
    },
    layout: {
      type: String,
      default: () => {
        return 'vertical'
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

  const searchForm = defineModel()
  const searchForm0 = ref({})
  const showNum = 7
  const expend = ref(true)
  const showExpendBtn = ref(false)
  import _ from 'lodash'
  import { reactive } from 'vue'
  watch(
    () => searchForm.value,
    () => {
      searchForm0.value = _.cloneDeep(searchForm.value)
    },
    { deep: true }
  )

  const showSearchCount = ref({})
  props.column.map((item) => {
    searchForm.value[item.dataIndex] = item.default || undefined
  })

  const showItemList = reactive({})
  const handleEnter = (param, searchKey) => {
    setTimeout(() => {
      query()
    })
  }
  const update = () => {
    showItemList.value = {}
    expend.value = true
    console.log('更新导入的搜索', props.column)
    if (props.expendable) {
      console.log('search true')
      let showCount = 0
      let searchCount = 0
      props.column.map((item, index) => {
        console.log('search 启动', searchCount, index, item.title, item.isSearch)
        if (item.isSearch) {
          searchCount++
          if (showCount < showNum) {
            showItemList[item.title] = true
            showCount++
            console.log('add true', index, item.title, showCount)
          } else {
            showItemList[item.title] = false
            console.log('add false', index, item.title)
          }
        } else {
          showItemList[item.title] = false
        }
      })
      showSearchCount.value = searchCount
      console.log('updata', showCount, searchCount, showItemList.value)
      if (searchCount > showNum) {
        showExpendBtn.value = true
      } else {
        showExpendBtn.value = false
      }
    } else {
      showExpendBtn.value = false
      props.column.map((item, index) => {
        showItemList[item.title] = true
        // showExpendBtn.value = false;
      })
    }
  }
  onMounted(() => {
    if (props.expendable) {
      let showCount = 0
      let searchCount = 0
      props.column.map((item, index) => {
        if (item.isSearch) {
          searchCount++
          if (showCount < showNum) {
            showItemList[item.title] = true
            showCount++
          } else {
            showItemList[item.title] = false
          }
        } else {
          showItemList[item.title] = false
        }
      })
      showSearchCount.value = searchCount
      if (searchCount > showNum) {
        showExpendBtn.value = true
      } else {
        showExpendBtn.value = false
      }
    } else {
      showExpendBtn.value = false
      props.column.map((item, index) => {
        showItemList[item.title] = true
      })
    }
  })

  const handleExpend = () => {
    expend.value = !expend.value
    let count = 0
    for (let key in showItemList) {
      count++
      if (count > showNum) {
        showItemList[key] = !showItemList[key]
      }
    }
    // showItemList.value.forEach((item,index)=> {
    //   let i = index;
    //   if(item!==null){

    //     showItemList.value[i] = !showItemList.value[i]
    //     // 无效
    //     // item=!item
    //   }
    // })
    // let index= 0
    // while(count<showNum){
    //   if(showItemList.value[index] !== null ){
    //     showItemList.value[index] = true;
    //     count ++;
    //   }
    //   index ++;
    // }
  }

  const queryRef = ref()

  const emit = defineEmits(['query', 'resetQuery'])

  const query = () => {
    searchForm.value = _.cloneDeep(searchForm0.value)
    emit('query')
  }

  const resetQuery = () => {
    searchForm.value = {}
    searchForm0.value = {}
    queryRef.value.resetFields()

    emit('resetQuery')
  }
  defineExpose({
    resetQuery,
    update,
    query,
    clear() {
      searchForm.value = {}
      searchForm0.value = {}
      queryRef.value.resetFields?.()
    }
  })

  // defineExpose({
  //   update
  // })
</script>

<style scoped lang="less">
  .chery-search {
    background-color: #fff;
    padding: 12px 16px 12px 16px;
    .floatBtn {
      padding-top: 0 !important;
    }
    .lastItem {
      flex: 1;
      display: flex;
      justify-content: right;
      // padding-top: 26px;
      // padding-bottom: 12px;
      padding-left: 0 !important;
      gap: 8px;
      align-items: baseline;
    }
  }

  .btn {
    // margin-left: 5px;
    // background-color: #f0f3f4;
    // border-color: #d9d9d9;
    // color: #081225;
    padding: 5px 16px;
  }
  .resetBtn {
    background-color: #ffffff;
  }
  .expendIcon {
    color: #081225;
    opacity: 0.25;
  }

  /* form-item样式 */
  .form-text-item {
    :deep(.ant-form-item-label) {
      > label {
        font-family: Misans-Regular;
        font-size: 14px;
        color: rgba(8, 18, 37, 0.65);
      }
    }
  }
  :deep(.ant-form-item-label) {
    padding-bottom: 4px !important;
  }
  :deep(.ant-form-item) {
    margin-bottom: 0 !important;
  }
  .last-row :deep(.ant-form-item) {
    margin-bottom: 0px !important;
  }
  .search-custome-component {
    width: 100%;
    border-radius: 2px;
  }

  /* .grayGreen{
    background-color: #06B5A0;
    border-color: #06B5A0;
    &:hover, &:focus {
      background-color: #06B5A0;
      border-color:#06B5A0;
    }
  } */
  :deep(.ant-picker-active-bar) {
    // left: 50% !important;
    width: 39px;
    // position: absolute;
    // background-color: red;
  }
</style>
