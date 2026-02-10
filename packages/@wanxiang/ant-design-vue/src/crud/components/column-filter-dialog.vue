<!--
 * @Author: slc
 * @Date: 2024-12-12 13:51:05
 * @LastEditors: 17355343538
 * @LastEditTime: 2025-01-16 17:07:39
 * @FilePath: \keyaccount-web\libs\ant-design-vue\crud\components\column-filter-dialog.vue
-->
<template>
  <a-modal
    v-model:open="visible"
    width="50vw"
    :title="'字段配置'"
    @ok="saveFields"
    class="my-config-modal"
    @cancel="cancelFields"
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
                  :style="{ display: 'flex', color: element.display ? '#C9CDD4' : undefined }"
                >
                  <HolderOutlined style="margin-right: 4px" />
                  {{ element.label }}
                </a-col>
                <a-col style="display: flex; justify-content: right" flex="none">
                  <EyeInvisibleOutlined
                    v-if="element.display"
                    @click="changeShow(element)"
                    class="gery"
                  />
                  <EyeOutlined v-if="!element.display" @click="changeShow(element)" />
                </a-col>
              </a-row>
            </a-card>
          </a-col>
        </template>
      </draggable>
    </a-row>
    <a-divider style="color: gray; margin: 0">以上为冻结表头字段</a-divider>
    <a-row :gutter="16" :wrap="true" :class="rowClass">
      <draggable
        :list="midFields"
        ghost-class="ghost"
        chosen-class="chosenClass"
        animation="300"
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
                  :style="{ display: 'flex', color: element.hide ? '#C9CDD4' : undefined }"
                >
                  <HolderOutlined style="margin-right: 4px" />
                  {{ element.label }}
                </a-col>
                <a-col style="display: flex; justify-content: right" flex="none">
                  <EyeInvisibleOutlined
                    v-if="element.hide"
                    @click="changeShow(element)"
                    class="gery"
                  />
                  <EyeOutlined v-if="!element.hide" @click="changeShow(element)" />
                </a-col>
              </a-row>
            </a-card>
          </a-col>
        </template>
      </draggable>
    </a-row>
  </a-modal>
</template>
<script setup name="ColumnFilterDrawer">
import { cloneDeep } from 'lodash'
import { ref, inject, reactive } from 'vue'
import draggable from 'vuedraggable'
import { HolderOutlined, EyeInvisibleOutlined, EyeOutlined } from '@ant-design/icons-vue'

const crud = inject('crud')
const visible = ref(false)

const emits = defineEmits(['save'])

const data = ref([])
const headFields = ref([])
const midFields = ref([])
const rowClass = ref('config-row')
const grabIconClass = ref('config-card-icon-hover')
const state = reactive({
  group1: {
    name: 'group1',
    pull: true,
    put: true
  }
})
/**
 * 打开弹框
 */
function handleShow(tableKey) {
  visible.value = true
  init(tableKey)
}
function init(tableKey) {
  let columns
  if (tableKey) {
    columns = localStorage.getItem(tableKey)
  }
  data.value = columns
    ? JSON.parse(columns)
    : crud.columns.map((el) => ({
        label: el.label,
        prop: el.prop,
        options: el.options,
        ...el.cell
      }))
  // 格式化表头数据，使其位于其所在位置
  headFields.value = data.value.filter((item) => {
    if (item.cell && item.cell.fixed === 'left') {
      item.fixed = 'left'
    }
    return item.fixed === 'left'
  })
  midFields.value = data.value.filter((item) => {
    if (item.cell && item.cell.fixed === 'right') {
      item.fixed = 'right'
    }
    return item.fixed !== 'left'
  })
}

const changeShow = (i) => {
  i.hide = !i.hide ? true : false
}
//拖拽结束的事件
const onEnd = () => {
  // 只要在这里将所有字段的属性进行重新赋值即可
  headFields.value.map((item) => {
    item.fixed = 'left'
  })
  midFields.value.map((item) => {
    item.fixed = item.fixed == 'right' ? item.fixed : undefined
  })
}

const saveFields = () => {
  const resFeilds = [...cloneDeep(headFields.value), ...cloneDeep(midFields.value)]
  emits('save', resFeilds)
  cancelFields()
}

const cancelFields = () => {
  visible.value = false
}

defineExpose({
  handleShow
})
</script>

<style lang="less" scoped>
.gery {
  color: #c9cdd4;
}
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

.ant-card :deep(.ant-card-body) {
  padding: 8px;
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
    padding: 5px !important;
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
  width: 680px;
}
</style>
