<template>
  <div class="type-table-layout" ref="el">
    <a-layout>
      <a-layout-sider :width="300">
        <Card :style="{ marginRight: '10px', height: '100%' }">
          <template #title>
            <div class="toolbar">
              <a-button type="primary" @click="handleAdd">新增</a-button>
            </div>
            <div class="search m-t-2">
              <a-input-search
                v-model="userSearchText"
                :placeholder="searchPlaceholder"
                @search="handleSearch"
              />
            </div>
          </template>
          <List :data-source="data" size="small" :locale="leftProp">
            <template #renderItem="{ item }">
              <a-list-item
                :class="{
                  'item-record': true,
                  'is-selected': item.id === currentSelectType
                }"
                @click="handleSelectType(item)"
              >
                <div
                  :class="['column', 'column--' + fieldName]"
                  v-for="(fieldName, index) in fields"
                  :key="index"
                >
                  <a-tooltip :title="item[fieldName]" v-if="fieldName === 'label'">
                    <span class="singe-line-text">{{ item[fieldName] }}</span>
                  </a-tooltip>
                  <span v-if="fieldName === 'value'" class="singe-line-text lighter">{{
                    item[fieldName]
                  }}</span>
                </div>
                <div class="column-action">
                  <a-button type="link" size="small" @click.stop="handleEdit(item)">编辑</a-button>
                  <a-button danger type="link" size="small" @click.stop="handleRemove(item)"
                    >删除
                  </a-button>
                </div>
              </a-list-item>
            </template>
            <template #footer>
              <div style="text-align: center">
                <a-button :disabled="isOver" @click="loadMore()"
                  >{{ isOver ? '没有更多了' : '加载更多' }}
                </a-button>
              </div>
            </template>
          </List>
        </Card>
      </a-layout-sider>
      <a-layout>
        <a-layout-content :style="contentStyle">
          <slot :type="selectType"></slot>
        </a-layout-content>
      </a-layout>
    </a-layout>
    <component :is="EditForm" ref="editform" @refresh="handleRefresh"></component>
  </div>
</template>
<script setup>
  import { Card, List, Modal } from 'ant-design-vue'
  import { ref } from 'vue'
  import { useResizeObserver } from '@vueuse/core'
  import useLeftTypeProp from './uses/useLeftTypeProp'
  import { useMessage } from '@/hooks/message'

  const currentSelectType = ref(null)
  const el = useTemplateRef('el')
  const editform = useTemplateRef('editform')

  const props = defineProps({
    leftTypeProp: {
      type: Object,
      default: () => ({ loadFn: () => ({ data: { items: [] } }) })
    }
  })
  const selectType = ref(null)
  const userSearchText = ref(null)
  const {
    data,
    fields,
    searchText,
    searchPlaceholder,
    onSelectType,
    isOver,
    loadMore,
    EditForm,
    loadData,
    onRemove
  } = useLeftTypeProp(props.leftTypeProp)

  const handleSearch = (v) => {
    searchText.value = v
  }

  const handleSelectType = (v) => {
    currentSelectType.value = v.id
    onSelectType(v)
  }

  const handleAdd = () => {
    editform.value.openDialog?.('add')
  }

  const handleEdit = (v) => {
    editform.value.openDialog?.('edit', v)
  }

  const handleRemove = (v) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定删除此项？删除后不可恢复',
      okText: '确认',
      cancelText: '取消',
      okType: 'danger',
      onOk: () => {
        onRemove(v.id)
          .then(() => {
            useMessage().success('删除成功')
            handleRefresh()
          })
          .catch((err) => {
            console.error(err)
          })
      }
    })
  }

  const handleRefresh = () => {
    loadData(true)
  }

  //动态计算内容高度
  useResizeObserver(document.body, () => {
    const rootEl = el.value
    document.getElementById('adminui-main').scrollTo({ top: 0 })
    const listWapperEl = rootEl.querySelector('.ant-list > div > div')
    listWapperEl.style['max-height'] =
      `${window.innerHeight - listWapperEl.getBoundingClientRect().top - 60}px`
    listWapperEl.style.overflow = 'auto'
  })
</script>
<style scoped>
  .type-table-layout {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    height: 100%;
    overflow: hidden;
  }

  .type-table-layout :deep(.ant-layout .ant-layout-sider) {
    background: transparent;
  }

  .type-table-layout :deep(.ant-card-head),
  .type-table-layout :deep(.ant-card-body) {
    padding: 10px;
  }

  .m-t-2 {
    margin-top: 10px;
  }

  .item-record:hover {
    background: #fafafa;
    cursor: pointer;
  }

  .singe-line-text {
    display: inline-block;
    max-width: 100%;
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;

    &.lighter {
      opacity: 0.6;
    }
  }

  .type-table-layout :deep(.column--label) {
    overflow: hidden;
    margin-right: 10px;
    line-height: 14px;
    height: 14px;
  }

  .type-table-layout :deep(.column--value) {
    max-width: 100px;
    min-width: 100px;
    text-align: right;
    line-height: 14px;
    opacity: 1;
    height: 14px;
    transition: all 0.3s ease-in;
  }

  .item-record {
    align-items: center;
    padding: 10px;
    position: relative;
  }

  .is-selected.item-record {
    background: #f6f0f0;
  }

  .column-action {
    position: absolute;
    top: 0;
    bottom: 0px;
    right: 0px;
    width: 100px;
    opacity: 0;
    transition: all 0.3s ease-in;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }

  .item-record:hover .column-action {
    opacity: 1;
  }

  .item-record:hover :deep(.column--value) {
    opacity: 0;
  }
</style>
