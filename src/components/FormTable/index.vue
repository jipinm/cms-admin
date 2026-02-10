<template>
  <div class="form-table" ref="tableRef">
    <a-form ref="scFormRef" :style="{ width: width }" :model="data">
      <a-table
        v-if="showIt"
        id="myTable"
        :class="`myTable${_uniqueId}`"
        :dataSource="data"
        :columns="reColumns"
        align="center"
        :rowKey="rowKey"
        :rowSelection="rowSelection"
        :pagination="false"
      >
        <template #headerCell="{ column }">
          <template v-if="column.key === 'PLUS'">
            <a-button type="default" shape="circle" :icon="h(PlusOutlined)" @click="rowAdd" />
          </template>
          <template v-else>
            <span :className="showStar(column)">{{ column.title }}</span>
          </template>
        </template>
        <template #bodyCell="{ column, index, record }">
          <template v-if="column.key === 'PRE'">
            <div>{{ index + 1 }}</div>
          </template>
          <template v-if="column.key === 'PLUS'">
            <div>{{ index + 1 }}</div>
          </template>
          <template v-if="column.key === 'OPTION'">
            <a-space>
              <a-button
                v-if="
                  column.btns.includes('add') && !(record._btns && !record._btns.includes('add'))
                "
                type="default"
                shape="circle"
                :icon="h(PlusOutlined)"
                @click="rowAdd(index)"
              />
              <a-button
                v-if="
                  column.btns.includes('delete') &&
                  !(record._btns && !record._btns.includes('delete'))
                "
                type="default"
                shape="circle"
                :icon="h(MinusOutlined)"
                @click="rowDel(record, index)"
              />
            </a-space>
          </template>
          <template v-if="column.key === 'DRAG'">
            <a-space>
              <HolderOutlined
                v-if="!column.text || typeof column.text(record) === 'number'"
                :class="`move move${_uniqueId}`"
              />
              <span v-if="column.text">{{ column.text(record) }}</span>
            </a-space>
          </template>
          <slot name="column" :column="column" :index="index" :record="record" />
          <template v-for="(col, idx) in columns" :key="idx">
            <template
              v-if="column.key === col.key && !column.isCustome && !keyWords.includes(column.key)"
            >
              <a-form-item :rules="column.rules ? column.rules : []" :name="[index, column.key]">
                <template v-if="col.component && !view">
                  <component
                    :is="col.component"
                    v-model:[col.value]="record[column.key]"
                    v-bind="col.attrs ? col.attrs(record) : {}"
                    v-on="col.ons ? col.ons(record) : {}"
                    :placeholder="'请输入' + col.title"
                  />
                </template>
                <template v-else>
                  <span v-if="col.options && col.options.length !== 0">
                    <template v-if="record[column.key]">
                      {{
                        col.options.find((item) => item.value === String(record[column.key])).label
                      }}
                    </template>
                  </span>
                  <template v-else>
                    <span
                      v-if="
                        col.attrs &&
                        col.attrs(record).options &&
                        col.attrs(record).options.length !== 0
                      "
                    >
                      {{ judgeLabel(col.attrs(record).options, record[column.key]) }}
                    </span>
                    <span v-else>{{ column.text ? column.text(record) : record[column.key] }}</span>
                  </template>
                </template>
              </a-form-item>
            </template>
          </template>
        </template>
      </a-table>
    </a-form>
  </div>
</template>
<script setup>
  import { HolderOutlined, PlusOutlined, MinusOutlined } from '@ant-design/icons-vue'
  import Sortable from 'sortablejs'
  import { h, nextTick } from 'vue'
  import { cloneDeep, uniqueId } from 'lodash'

  const scFormRef = ref()
  const tableRef = ref()

  const keyWords = ['PRE', 'PLUS', 'DRAG', 'OPTION']

  const props = defineProps({
    // 表格数据
    modelValue: {
      type: Array,
      default: () => []
    },
    // 无数据时的提示语
    placeholder: {
      type: String
      // default: '暂无数据'
    },
    columns: {
      type: Array,
      default: () => []
    },
    width: {
      type: String,
      default: '100%'
    },
    rowKey: {
      type: String,
      default: 'id'
    },
    // 多选的列
    rowSelection: {
      type: Object,
      default: null
    },
    // 是否是查看模式
    view: {
      type: Boolean,
      default: false
    },
    // 是否给添加增加校验逻辑
    isLimitOpts: {
      type: Boolean,
      default: false
    }
  })

  const judgeLabel = (options, value) => {
    const element = options.value.find((item) => item.value === value)
    if (element) {
      return element.label
    } else {
      return value
    }
  }

  const showStar = (column) => {
    if (column.rules && column.rules.length > 0) {
      return column.rules.findIndex((item) => item.required) !== -1 ? 'star' : ''
    }
    return ''
  }

  const emit = defineEmits(['update:modelValue', 'delete'])

  const reColumns = computed(() => {
    const list = []
    props.columns.forEach((column, index) => {
      // 查看模式
      // 查看模式不显示规则 key不包含在keyWords中
      if (
        !(props.view && keyWords.includes(column.key)) &&
        // 编辑模式不显示规则 viewDisable等于false
        !(!props.view && column.viewDisable)
      ) {
        const col = cloneDeep(column)
        delete col.component
        delete col.attrs
        delete col.value
        col.width = column.width || 100
        list.push(col)
      }
    })
    return list
  })

  // 表格数据
  const data = computed({
    get() {
      return props.modelValue
    },
    // 写入值
    set(newVal) {
      emit('update:modelValue', newVal)
    }
  })

  const _uniqueId = uniqueId()

  const showIt = ref(true)
  const rowDrop = () => {
    const tbody = document.querySelector(`.myTable${_uniqueId} tbody`)
    Sortable.create(tbody, {
      handle: `.move${_uniqueId}`,
      animation: 300,
      ghostClass: 'ghost',
      dragoverBubble: false,
      onUpdate: function ({ oldIndex, newIndex }) {
        if (oldIndex === newIndex) {
          return
        }
        const curRow1 = data.value.splice(oldIndex, 1)[0]
        data.value.splice(newIndex, 0, curRow1)

        showIt.value = false
        nextTick(() => {
          showIt.value = true
          nextTick(() => {
            rowDrop()
          })
        })
      }
    })
  }

  const toAdd = (index) => {
    const temp = {}
    props.columns.forEach((column) => {
      if (!keyWords.includes(column.key)) {
        temp[column.key] = column.default || undefined
      }
    })
    if (index) {
      data.value.splice(index + 1, 0, temp)
    } else {
      data.value.push(temp)
    }
    rowDrop()
  }

  // 新增一行
  const rowAdd = (index) => {
    if (props.isLimitOpts) {
      emit(
        'add',
        () => {
          toAdd(index)
        },
        data.value,
        index
      )
    } else {
      toAdd(index)
    }
  }

  /**
   * 删除一行
   * @param {Object} row - 要删除的行数据
   * @param {number} index - 要删除的行的索引
   */
  const rowDel = (row, index) => {
    emit(
      'delete',
      () => {
        data.value.splice(index, 1)
      },
      row
    )
  }

  const verify = () => {
    return new Promise((resolve, reject) => {
      scFormRef.value
        .validate()
        .then(async () => {
          resolve(true)
        })
        .catch((err) => {
          resolve(false)
        })
    })
  }

  onMounted(() => {
    if (props.columns.map((item) => item.key).includes('DRAG')) {
      rowDrop()
    }
  })

  defineExpose({
    rowDrop,
    verify
  })
</script>

<style lang="less" scoped>
  .form-table {
    width: 100%;
    overflow: auto;
    .form-table-handle {
      text-align: center;
      span {
        display: inline-block;
      }
      button {
        display: none;
      }
    }
    .hover-row {
      .form-table-handle-delete {
        span {
          display: inline-block;
        }
        button {
          display: none;
        }
      }
    }
    .move {
      font-size: 14px;
      margin-top: 3px;
      cursor: move;
    }
  }
</style>
<style lang="less">
  #myTable {
    .ant-form-item {
      margin-bottom: 0;
    }
    .ant-col {
      min-height: auto;
    }
    .star:before {
      display: inline-block;
      margin-right: 4px;
      color: red;
      font-size: 18px;
      line-height: 1;
      content: '*';
    }
  }
</style>
