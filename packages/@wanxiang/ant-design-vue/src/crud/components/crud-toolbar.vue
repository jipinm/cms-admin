<!--
 * @Author: slc
 * @Date: 2024-12-10 08:56:44
 * @LastEditors: 17355343538
 * @LastEditTime: 2025-01-07 21:38:32
 * @FilePath: \keyaccount-web\libs\ant-design-vue\crud\components\crud-toolbar.vue
-->
<template>
  <Space style="position: relative; top: 2px">
    <Button icon="ReloadOutlined" v-if="false" circle @click="emits('refresh')"></Button>
    <!-- <Button title="字段匹配" icon="FilterOutlined" circle @click="emits('filter')"></Button> -->
    <a-tooltip placement="top" title="字段配置">
      <SettingOutlined
        title=""
        @click="emits('filter')"
        style="font-size: 14px; margin-left: 10px; color: #666"
      />
    </a-tooltip>
    <Button
      icon="SearchOutlined"
      v-if="showSearchIcon && false"
      circle
      @click="emits('toggle')"
    ></Button>
    <Button
      icon="DownloadOutlined"
      v-if="showDowloadIcon && false"
      circle
      @click="handleExport"
    ></Button>
  </Space>
</template>

<script setup name="CrudToolbar">
import { computed, inject, ref } from 'vue'
import Button from '../../basic/button.vue'
import Space from '../../basic/space'
import { SettingOutlined } from '@ant-design/icons-vue'

const props = defineProps({
  toolbar: {
    type: Object,
    default: () => ({ search: true, refresh: true })
  }
})

const emits = defineEmits(['refresh', 'export', 'toggle', 'filter'])

const crud = inject('crud')

const showSearchIcon = computed(() => crud.searchColumns.value.length > 0)

const showDowloadIcon = computed(() => !!props.toolbar.export)

const loading = ref(false)
const handleExport = async () => {
  loading.value = true
  emits('export', () => {
    loading.value = false
  })
}
</script>
