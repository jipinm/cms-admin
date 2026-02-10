<template>
  <div class="menu">
    <Table
      ref="tableRef"
      :columns="columns"
      :rowKey="'id'"
      :tableProps="tableProps"
      :formProps="{ layout: 'vertical' }"
      :getData="fetchData"
      :hasPage="false"
      @data-change="handleChange"
    >
      <template #search="{ model, getData }">
        <a-form-item
          class="mb-0"
          label="菜单名称"
          name="name"
          :labelCol="{ span: 8 }"
          :wrapperCol="{ span: 8 }"
        >
          <a-input
            placeholder="请输入"
            v-model:value="model.name"
            :maxlength="50"
            allowClear
            @keyup.enter="getData"
          />
        </a-form-item>
      </template>
      <template #title> 菜单明细 </template>
      <template #header>
        <a-space>
          <a-button type="primary" @click="handleAdd" v-permission="'menu:create'">新 增</a-button>
          <a-button @click="handleExpand">展开/折叠</a-button>
        </a-space>
      </template>
    </Table>
    <Form @refresh="handleRefresh" :extra-data="extraData" ref="formRef" />
  </div>
</template>
<script setup name="Menu">
  import { h, withDirectives } from 'vue'
  import { Button, Space, Tag, Tooltip } from 'ant-design-vue'
  import { CaretRightOutlined, CaretDownOutlined } from '@ant-design/icons-vue'
  import Table from '@/components/Table/index.vue'
  import SvgIcon from '@/components/SvgIcon/index'
  import ButtonwithDel from '@/components/ButtonwithDel'
  import { delObj, getMenusTree } from '@/api/system/menu'
  import { treeEach } from '@/utils/other'
  import Form from './form'

  const props = defineProps({
    type: {
      type: String
    }
  })

  const tableRef = ref()
  const formRef = ref()
  const expandedRowKeys = ref([])
  const tableProps = computed(() => {
    return {
      // bordered: true,
      expandIcon(props) {
        // debugger
        if (props.record.children && props.record.children.length > 0) {
          if (props.expanded) {
            return h(
              'span',
              {
                class: 'cursor-pointer mr-2',
                onClick(evt) {
                  props.onExpand(props.record, evt)
                }
              },
              h(CaretDownOutlined)
            )
          } else {
            return h(
              'span',
              {
                class: 'cursor-pointer mr-2',
                onClick(evt) {
                  props.onExpand(props.record, evt)
                }
              },
              h(CaretRightOutlined)
            )
          }
        } else {
          return h('span', {
            class: 'pr-[14px] mr-2',
            onClick(evt) {
              props.onExpand(props.record, evt)
            }
          })
        }
      },
      expandedRowKeys: expandedRowKeys.value,
      'onUpdate:expandedRowKeys': function (val) {
        expandedRowKeys.value = val
      }
    }
  })
  const extraData = computed(() => {
    return {
      menuChannel: props.type
    }
  })
  const columns = computed(() => [
    {
      title: '菜单名称',
      dataIndex: 'name'
    },
    {
      title: '英文菜单名称',
      dataIndex: 'nameEn'
    },
    {
      title: '排序',
      dataIndex: 'sortOrder'
    },
    {
      title: '图标',
      dataIndex: 'icon',
      customRender({ text, record, index }) {
        return h(SvgIcon, { name: record.meta.icon })
        // return h(antIconNames.map[record.meta.icon] ?? 'i', {})
      }
    },
    {
      title: '路由',
      dataIndex: 'path'
    },
    {
      title: '类型',
      dataIndex: 'menuType',
      customRender({ text, record, index }) {
        if (text === 'MENU') {
          return h(Tag, { bordered: true, color: 'blue' }, () => '菜单')
        }
        if (text === 'BUTTON') {
          return h(Tag, { bordered: true, color: 'success' }, () => '按钮')
        }
        if (text === 'FOLDER') {
          return h(Tag, { bordered: true }, () => '目录')
        }
      }
    },
    {
      title: '缓冲',
      dataIndex: 'isKeepAlive',
      customRender({ text, record, index }) {
        if (record.meta.isKeepAlive) {
          return h(Tag, { bordered: true, color: 'green' }, () => '开启')
        } else {
          return h(Tag, { bordered: true, color: 'pink' }, () => '关闭')
        }
      }
    },
    {
      title: '是否可见',
      dataIndex: 'meta.isHide',
      customRender({ text, record, index }) {
        if (record.menuType == 'MENU') {
          if (record.meta.isHide == 0) {
            return h(Tag, { bordered: true, color: 'green' }, () => '是')
          } else {
            return h(Tag, { bordered: true, color: 'pink' }, () => '否')
          }
        } else {
          return ''
        }
      }
    },
    {
      title: '权限标识',
      dataIndex: 'permission'
    },
    {
      title: '操作',
      fixed: 'right',
      customRender({ text, record, index }) {
        return h(Space, {}, () => [
          withDirectives(
            h(
              Button,
              {
                type: 'link',
                size: 'small',
                onClick() {
                  formRef.value.openDialog?.('add', record)
                }
              },
              () => '新增'
            ),
            [['permission', 'menu:create']]
          ),
          withDirectives(
            h(
              Button,
              {
                type: 'link',
                size: 'small',
                onClick() {
                  formRef.value.openDialog?.('edit', record)
                }
              },
              () => '修改'
            ),
            [['permission', 'menu:update']]
          ),
          (record.children || []).length > 0
            ? null /* h(
                Tooltip,
                {
                  title: '菜单包含下级不能删除'
                },
                () =>
                  h(
                    Button,
                    {
                      type: 'link',
                      disabled: true,
                      size: 'small'
                    },
                    () => '删除'
                  )
              ) */
            : withDirectives(
                h(
                  ButtonwithDel,
                  {
                    type: 'link',
                    size: 'small',
                    url: delObj,
                    params: [record.id],
                    onSuccess: handleRefresh
                  },
                  () => '删除'
                ),
                [['permission', 'menu:delete']]
              )
        ])
      }
    }
  ])
  function fetchData(params) {
    return getMenusTree({ ...params })
  }
  function handleAdd() {
    formRef.value.openDialog?.('add')
  }
  let allExpanded = []
  function handleExpand() {
    if (expandedRowKeys.value.length === 0) {
      expandedRowKeys.value = allExpanded
    } else {
      expandedRowKeys.value = []
    }
  }
  function handleChange(data) {
    allExpanded = []
    treeEach(data, function (val) {
      if (Array.isArray(val.children)) {
        allExpanded.push(val.id)
      }
    })
  }
  function handleRefresh() {
    tableRef.value.refresh?.()
  }
</script>
<style lang="less" scoped>
  :deep(.ant-table) {
    border-top: 1px solid #d9d9d9;
    border-left: 1px solid #d9d9d9;
    border-right: 1px solid #d9d9d9;
    border-radius: 2px;
  }
  :deep(.ant-table-wrapper) {
    .ant-table-thead > tr > th,
    .ant-table:not(.ant-table-bordered) .ant-table-tbody > tr > td {
      border-color: #d9d9d9;
    }
  }
</style>
