<template name="configfield">
  <a-modal
    v-model:open="open"
    width="680px"
    :title="'字段配置'"
    @ok="saveFields"
    class="my-config-modal"
    transitionName=""
    maskTransitionName=""
    centered
    :bodyStyle="{ 'max-height': '80vh', overflowY: 'auto' }"
  >
    <a-row :gutter="16" :wrap="true" :class="rowClass">
      <draggable
        :list="headFields"
        ghost-class="ghost"
        chosen-class="chosenClass"
        animation="300"
        @start="onStart"
        @end="onEnd"
        :group="state.group1"
        style="display: flex; flex-wrap: wrap; width: 5000px"
      >
        <template #item="{ element }">
          <a-col :span="8" :key="element.dataIndex" :class="grabIconClass">
            <a-card size="small" class="ant-card">
              <a-row>
                <a-col
                  flex="auto"
                  :style="{ display: 'flex', color: element.hidden ? '#C9CDD4' : undefined }"
                >
                  <moreOutlined style="margin-right: 4px" />
                  {{ element.title }}
                </a-col>
                <a-col style="display: flex; justify-content: right" flex="none">
                  <eyeInvisibleOutlined v-if="element.hidden" @click="changeShow(element)" />
                  <eyeOutlined v-if="!element.hidden" @click="changeShow(element)" />
                </a-col>
              </a-row>
            </a-card>
          </a-col>
        </template>
      </draggable>
    </a-row>
    <a-divider style="color: gray; margin: 0">以上为冻结字段</a-divider>
    <a-row :gutter="16" :wrap="true" :class="rowClass">
      <draggable
        :list="midFields"
        ghost-class="ghost"
        chosen-class="chosenClass"
        animation="300"
        @start="onStart"
        @end="onEnd"
        :group="state.group1"
        style="display: flex; flex-wrap: wrap; width: 5000px"
      >
        <template #item="{ element }">
          <a-col :span="8" :key="element.dataIndex" :class="grabIconClass">
            <a-card size="small" class="ant-card">
              <a-row>
                <a-col
                  flex="auto"
                  :style="{ display: 'flex', color: element.hidden ? '#C9CDD4' : undefined }"
                >
                  <moreOutlined style="margin-right: 4px" />
                  {{ element.title }}
                </a-col>
                <a-col style="display: flex; justify-content: right" flex="none">
                  <eyeInvisibleOutlined v-if="element.hidden" @click="changeShow(element)" />
                  <eyeOutlined v-if="!element.hidden" @click="changeShow(element)" />
                </a-col>
              </a-row>
            </a-card>
          </a-col>
        </template>
      </draggable>
    </a-row>
    <a-divider style="color: gray; margin: 0" v-show="false">以下为冻结表尾字段</a-divider>
    <a-row :gutter="16" :wrap="true" :class="rowClass" v-show="false">
      <draggable
        :list="tailFields"
        ghost-class="ghost"
        chosen-class="chosenClass"
        animation="300"
        @start="onStart"
        @end="onEnd"
        :group="state.group1"
        :move="(event) => canMove(event)"
        style="display: flex; flex-wrap: wrap; width: 5000px"
      >
        <template #item="{ element }">
          <a-col
            :span="8"
            :key="element.dataIndex"
            :class="grabIconClass"
            :id="element.type == 'operations' ? 'ops-col-undraggable' : undefined"
            :style="{ display: element.type == 'operations' ? 'none' : undefined }"
          >
            <a-card size="small" class="ant-card">
              <a-row>
                <a-col
                  flex="auto"
                  :style="{ display: 'flex', color: element.hidden ? '#C9CDD4' : undefined }"
                >
                  <moreOutlined v-if="element.type !== 'operations'" style="margin-right: 4px" />
                  {{ element.title }}
                </a-col>
                <a-col style="display: flex; justify-content: right" flex="none">
                  <eyeInvisibleOutlined v-if="element.hidden" @click="changeShow(element)" />
                  <eyeOutlined v-if="!element.hidden" @click="changeShow(element)" />
                </a-col>
              </a-row>
            </a-card>
          </a-col>
        </template>
      </draggable>
    </a-row>
  </a-modal>
</template>
<script setup>
  import draggable from 'vuedraggable'
  import { onMounted, ref, watch, unref, reactive, computed } from 'vue'
  import _ from 'lodash'
  import { EyeInvisibleOutlined, EyeOutlined, HolderOutlined } from '@ant-design/icons-vue'
  import moreOutlined from './icons/moreOutlined.vue'
  import eyeOutlined from './icons/eyeOutlined.vue'
  import eyeInvisibleOutlined from './icons/eyeInvisibleOutlined.vue'
  //   import 'vue-draggable-resizable/dist/VueDraggableResizable.css'
  const props = defineProps({
    fields: {
      type: Array,
      defualt: () => []
    },
    colState: {
      type: Object,
      default: () => {}
    }
  })
  const open = defineModel('open')
  const newFields = ref([])
  const headFields = ref([])
  const midFields = ref([])
  const tailFields = ref([])
  const grabIconClass = ref('config-card-icon-hover')
  const state = reactive({
    group1: {
      name: 'group1',
      pull: true,
      put: true
    }
  })

  const emit = defineEmits(['save'])
  watch(props, (newVal) => {
    // 将computed套ref的结构包在新的ref中，避免循环结构
    const myfields = ref(newVal.fields)
    newFields.value = JSON.parse(JSON.stringify(myfields.value))
    // 需要将colState的属性赋值给newFields
    newFields.value = newFields.value
      .filter((item) => item.dataIndex !== 'id')
      .map((item) => {
        const fieldState = newVal.colState?.[item.dataIndex]
        if (fieldState) {
          item.hidden = fieldState.hidden
          item.fixed = fieldState.fixed
          item.columnSortKey = fieldState.columnSortKey
        }
        return item
      })
      .sort((o1, o2) => o1.columnSortKey - o2.columnSortKey)
    reloadFields()
  })

  const reloadFields = () => {
    headFields.value = newFields.value.filter((item) => {
      return item.fixed == true || item.fixed == 'left'
    })
    midFields.value = newFields.value.filter((item) => {
      return !item.fixed || item.fixed == undefined
    })
    tailFields.value = newFields.value.filter((item) => {
      return item.fixed == 'right'
    })
  }

  const changeShow = (i) => {
    if (!i.hidden) {
      i.hidden = true
    } else i.hidden = false
  }

  const rowClass = ref('config-row')

  let startEvent = null

  //拖拽开始的事件
  const onStart = (event) => {
    startEvent = event
  }

  //拖拽结束的事件
  const onEnd = () => {
    // 只要在这里将所有字段的属性进行重新赋值即可
    headFields.value.map((item) => {
      item.fixed = 'left'
    })
    midFields.value.map((item) => {
      item.fixed = undefined
    })
    tailFields.value.map((item) => {
      item.fixed = 'right'
    })
    // 将操作按钮排序到最后
    tailFields.value.sort((a, b) => {
      if (a.type == 'operations') return 1
      if (b.type == 'operations') return -1
      return 0
    })
  }

  const canMove = (evt) => {
    // console.log('canMove', evt)
    if (startEvent.item?.id == 'ops-col-undraggable') return false
    return true
  }

  const saveFields = () => {
    const resFeilds = [
      ..._.cloneDeep(headFields.value),
      ..._.cloneDeep(midFields.value),
      ..._.cloneDeep(tailFields.value)
    ]
    emit('save', resFeilds)
  }
</script>
<style lang="less" scoped>
  .itxst {
    width: 600px;
    display: flex;
  }
  .itxst > div:nth-of-type(1) {
    flex: 1;
  }
  .itxst > div:nth-of-type(2) {
    width: 270px;
    padding-left: 20px;
  }
  .item {
    border: solid 1px #eee;
    padding: 6px 10px;
    text-align: left;
  }

  .item:hover {
    cursor: move;
  }
  .item + .item {
    margin-top: 10px;
  }
  .ghost {
    // border: solid 1px #cccccc;
  }
  .chosenClass {
    // background-color: #f1f1f1;
  }

  .ant-card :deep(.ant-card-body) {
    padding: 5px;
  }

  .config-row {
    min-height: 50px;
    &:not(:has(.ant-card)) {
      display: flex; /* 使用flex布局 */
      justify-content: center; /* 水平居中 */
      align-items: center; /* 垂直居中 */
      &::before {
        /* 基础（14）/Base Regular 基础-常规 */
        font-family: MiSans-Regular;
        font-size: 14px;
        font-weight: 330;
        line-height: 22px;
        text-align: center;
        transform: translateY(50%);
        /* 文字色/置灰信息 */
        color: rgba(8, 18, 37, 0.45);
      }
      &:nth-child(1)::before {
        content: '拖拽字段至此将字段冻结';
      }
      &:nth-child(3)::before {
        content: '拖拽字段至此将字段解冻';
      }
    }
  }
  .config-row-hover {
    min-height: 50px;
    // background-color: #f0f0f0;
  }
  :deep(.ant-col) {
    margin-top: 5px;
    margin-bottom: 5px;
  }
  .config-card-icon-hover {
    cursor: grab;
  }
  .config-card-icon-dragging {
    cursor: grabbing;
  }
  .ant-card {
    :deep(.ant-card-body) {
      padding: 5px 8px 5px 8px !important;
      .ant-col {
        margin: 0px;
        /* 基础（14）/Base Regular 基础-常规 */
        font-family: MiSans-Regular;
        font-size: 14px;
        // font-weight: 330;
        line-height: 22px;
        text-transform: capitalize;
        letter-spacing: 0em;
        font-variation-settings: 'opsz' auto;
        /* 文字色/强调/正文标题 */
        color: rgba(8, 18, 37, 0.88);
      }
    }
  }
  .my-config-modal .ant-divider {
    padding: 0px 12px 0px 12px !important;
    margin: 12px 0px 12px 0px !important;
    :deep(.ant-divider-inner-text) {
      /* 小号（12）/SM Regular 小-常规 */
      font-family: MiSans-Regular;
      font-size: 12px !important;
      // font-weight: 330;
      line-height: 20px;
      text-transform: capitalize;
      letter-spacing: 0em;
      font-variation-settings: 'opsz' auto;
      /* 文字色/置灰信息 */
      color: rgba(8, 18, 37, 0.45);
    }
  }
  .my-config-modal {
    width: 680px !important;
    max-height: 100vh;
  }
</style>

<style lang="less"></style>
