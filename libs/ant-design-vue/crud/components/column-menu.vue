<!--
 * @Author: slc 
 * @Date: 2024-12-10 08:56:44
 * @LastEditors: slc 
 * @LastEditTime: 2024-12-13 10:17:19
 * @FilePath: \keyaccount-web\libs\ant-design-vue\crud\components\column-menu.vue
-->
<template>
  <slot :row="row" v-bind="rawAttrs"></slot>
  <Button
    link
    type="primary"
    size="small"
    @click.stop="crud.rowView(row, $attrs.$index)"
    v-permission="crud.getPermission('read', row, $attrs.$index)"
    v-if="crud.controller.read"
    :style="{ sort: -1 }"
    icon="EyeOutlined"
  >
    查看
  </Button>

  <Button
    link
    type="primary"
    size="small"
    @click.stop="crud.rowEdit(row, $attrs.$index)"
    v-permission="crud.getPermission('update', row, $attrs.$index)"
    v-if="crud.controller.update"
    :style="{ sort: 20 }"
    icon="EditOutlined"
  >
    编辑
  </Button>
  <Button
    link
    type="primary"
    size="small"
    @click="crud.rowDel(row, $attrs.$index)"
    v-permission="crud.getPermission('delete', row, $attrs.$index)"
    v-if="crud.controller.delete"
    :style="{ sort: 30 }"
    icon="DeleteOutlined"
  >
    删除
  </Button>
</template>
<script setup>
import { inject, useAttrs } from 'vue'
import Button from '../../basic/button'

const rawAttrs = useAttrs()

const props = defineProps({
  row: {}
})

const crud = inject('crud')
</script>
