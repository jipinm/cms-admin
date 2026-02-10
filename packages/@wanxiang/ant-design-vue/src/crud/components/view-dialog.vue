<template>
  <Dialog
    v-if="isDomRender"
    title="查看"
    v-model="visible"
    class="crud-view-dialog"
    appen-to-body
    :before-close="hide"
  >
    <ADescriptions :column="24" border>
      <template v-for="item in myColumns" :key="item.prop">
        <!-- ADescriptions 获取子组件识别子组件名称 ADescriptionsItem，所以暂时无法转换 -->
        <ADescriptionsItem :label="item.label" :span="item.span || 12">
          <div>
            <slot :name="item.prop" :column="item" :row="state.row" :readonly="true">
              {{
                item.formatter
                  ? item.formatter(state.row)
                  : findByValue(item.options, state.row[item.prop])
              }}
            </slot>
          </div>
        </ADescriptionsItem>
      </template>
    </ADescriptions>

    <template #footer>
      <Button type="primary" @click="hide">关闭 </Button>
    </template>
  </Dialog>
</template>
<script setup>
import { computed } from 'vue'
import { findByValue } from '../../utils'

import Dialog from '../../feedback/dialog.vue'
import Button from '../../basic/button'
import Descriptions from '../../data/descriptions'
import DescriptionsItem from '../../data/descriptions-item'
import { useDialog } from '../../hook/dialog'

const props = defineProps({ columns: {} })

const { state, show, hide, visible, isDomRender } = useDialog()

const myColumns = computed(() => {
  return props.columns
    .map((v) => {
      return {
        prop: v.prop,
        label: v.label,
        options: v.options,
        ...v.formItem
      }
    })
    .filter((column) => {
      return 'viewDisplay' in column
        ? column.viewDisplay
        : 'display' in column
          ? column.display
          : true
    })
})

defineExpose({ show })
</script>

<style lang="scss">
.crud--view-dialog {
  .el-descriptions__label {
    white-space: nowrap;
  }

  .el-descriptions__content {
    word-break: break-all;
  }
  img {
    max-width: 200px;
    max-height: 200px;
  }
}
</style>
