<template>
  <sc-form-table
    ref="fieldTableRef"
    v-model="formData"
    :columns="columns"
    placeholder="暂无数据"
    @delete="toDelete"
  >
    <template #column="{ column, index, record, view }">
      <template v-if="column.key === 'extra'">
        <a-form-item
          :name="[index, 'extra']"
          :rules="column.rules"
        >
          <template v-if="view">
            <span>{{ record.extra }}</span>
          </template>
          <template v-else>
            <a-input v-model:value="record.extra" placeholder="请输入额外值" />
          </template>
        </a-form-item>
      </template>
    </template>
  </sc-form-table>
  <a-button type="primary" @click="toSumbit">提交</a-button>
</template>

<script setup>
  const ScFormTable = defineAsyncComponent(() => import('@/components/FormTable/index.vue'));

  import { Select, Input } from 'ant-design-vue'
  import { shallowRef } from 'vue'

  const columns = ref([
    // 加号 + 序号
    {
      title: '',
      key: 'PLUS',
      width: 40
    },
    // 拖拽控件
    {
      title: '拖拽排序',
      key: 'DRAG',
      width: 90
    },
    /** start formitem */
    {
      title: '标准名称',
      key: 'name',
      component: Select,
      value: 'value',
      attrs: (records) => {
        return {
          options: [{ label: 'A+级', value: '1' }, { label: 'A级', value: '2' }, { label: 'B级', value: '3' }, { label: 'C级', value: '4' }, { label: 'D级', value: '5' }],
          style: { width: '150px' }
        }
      },
      default: '1',
      rules: [
        { required: true, message: `请输入标准名称` }
      ]
    },
    {
      title: '标准值',
      key: 'value',
      default: undefined,
      component: Input,
      value: 'value',
      rules: [
        { required: true, message: `请输入值` }
      ]
    },
    // 自定义组件插槽形式
    {
      title: '额外值',
      key: 'extra',
      default: undefined,
      isCustome: true,
      rules: [
        { required: true, message: `请输入额外值` }
      ]
    },
    /** end formitem */
    // 操作
    {
      title: '操作',
      key: 'OPTION',
      // 按钮值
      btns: ['add', 'delete']
    }
  ])

  const formData = ref([])
  const fieldTableRef = ref()

  const toDelete = (cb, row) => {
    // 确定可以删除
    cb()
  }

  const toSumbit = async () => {
    const res = await fieldTableRef.value.verify()
    if (!res) {
      return
    }
    // 接口提交
  }
</script>