<template>
  <div class="c-crud">
    <Card class="c-crud-header" v-show="searchVisible" v-if="searchColumns.length">
      <slot name="crud-header">
        <Form
          ref="formRef"
          :colon="false"
          class="c-dynamic-form"
          :label-width="props.layout == 'vertical' ? 'auto' : props.labelWidth"
          :layout="props.layout"
        >
          <Row :gutter="24">
            <template v-for="column in searchColumns" :key="column.prop">
              <template v-if="searchExpanded ? column.search === 1 : true">
                <Col :span="props.colSpan || colSpan">
                  <FormItem :class="`crud-search-item__${column.prop}`">
                    <template #label>
                      <slot :name="`${column.prop}SearchLabel`">{{ column.label }}</slot>
                    </template>
                    <slot :name="`${column.prop}Search`" :column="column" :row="mySearchValue">
                      <component
                        :is="getSearchComponent(column, mySearchValue, 'search')"
                        :placeholder="getSearchPlaceholder(column)"
                        v-model="mySearchValue[column.prop]"
                        v-bind="getSearchComponentBinding(column, row, 'search')"
                      />
                    </slot>
                  </FormItem>
                </Col>
              </template>
            </template>
            <Col flex="auto">
              <FormItem
                class="crud-search-item__menu"
                :class="[
                  (firstSearchColumns.length % (24 / (props.colSpan || colSpan)) == 0 &&
                    searchExpanded) ||
                  (searchColumns.length % (24 / (props.colSpan || colSpan)) == 0 && !searchExpanded)
                    ? 'unexpand'
                    : ''
                ]"
              >
                <Space>
                  <Button
                    type="text"
                    @click="searchExpanded = !searchExpanded"
                    v-if="showSearchExpanded"
                  >
                    {{ searchExpanded ? '展开' : '收起' }}
                    <DownOutlined class="expendIcon" v-if="searchExpanded === true" />
                    <UpOutlined class="expendIcon" v-else />
                  </Button>
                  <!-- icon="SearchOutlined" -->
                  <Button type="primary" @click="handleSearchClick"> 查询 </Button>
                  <!-- icon="ReloadOutlined" -->
                  <Button type="primary" ghost @click="handleReset">重置</Button>
                </Space>
              </FormItem>
            </Col>
          </Row>
        </Form>
      </slot>
      <slot name="searchExt"></slot>
    </Card>
    <Card class="c-crud-body">
      <template #header>
        <div class="c-crud-toolbar">
          <div class="c-crud-toolbar__left">
            <span class="c-crud-toolbar_name">数据列表</span>
            <Space>
              <CrudToolbar :toolbar="toolbar" v-on="toolbarController || {}"></CrudToolbar>
            </Space>
          </div>
          <div class="c-crud-toolbar__right">
            <Space>
              <Button
                type="primary"
                icon="PlusOutlined"
                v-permission="getPermission('create')"
                v-if="myController.create"
                @click="rowAdd"
              >
                新建
              </Button>
              <slot name="menuLeft"></slot>
              <slot name="menuRight"></slot>
            </Space>
          </div>
        </div>
      </template>
      <slot name="tablePrepend"></slot>

      <slot name="listView" :data="tableData" :columns="tableColumns">
        <Spin :spinning="loading">
          <Table
            :data="tableData"
            :columns="tableColumns"
            v-bind="tableAttrs"
            ref="tableRef"
            :key="randomKey"
          >
            <template #bodyCell="scope">
              <slot name="bodyCell" v-bind="scope"></slot>
            </template>
            <template #headerCell="scope">
              <slot name="headerCell" v-bind="scope"></slot>
            </template>
            <template v-for="item in tableColumns" #[item.prop]="scope" :key="item.prop">
              <template v-if="item.prop === 'menu'">
                <Space>
                  <ColumnMenu v-bind="scope">
                    <slot name="menu" v-bind="scope"></slot>
                  </ColumnMenu>
                </Space>
              </template>
              <template v-else>
                <slot :name="item.prop" v-bind="scope"></slot>
              </template>
            </template>

            <template v-for="item in slotGroup.colHeaderSlot" #[item]="scope">
              <slot :name="item" v-bind="scope"></slot>
            </template>
          </Table>
          <div class="c-crud-footer" v-if="showPager || $slots.footer">
            <div class="crud-footer__extra">
              <slot name="footer"></slot>
            </div>
            <Pagination
              :show-total="(total) => `共计 ${total} 条`"
              :disabled="loading"
              v-model:current="page.current"
              v-model:page-size="page.size"
              :page-size-options="page.sizes"
              :total="page.total"
              @show-size-change="handleSizeChange"
              @change="handleCurrentChange"
              v-if="showPager"
            />
          </div>
        </Spin>
      </slot>
    </Card>
    <EditDialog :columns="columns" v-bind="{ formAttrs }" ref="editDialogRef" :width="dialogWidth">
      <template v-for="item in slotGroup.formSlot" #[item]="scope">
        <slot :name="`${item}Form`" v-bind="scope"></slot>
      </template>
    </EditDialog>
    <ViewDialog :columns="columns" v-bind="{ formAttrs }" ref="viewDialogRef" :width="dialogWidth">
      <template v-for="item in slotGroup.defaultSlot" #[item]="scope">
        <slot :name="item" v-bind="scope"></slot>
      </template>
    </ViewDialog>
    <!-- <ColumnFilterDrawer @change="updateTableColumns" ref="filterRef"></ColumnFilterDrawer> -->
    <ColumnFilterDialog @save="saveTableColumns" ref="filterRef"></ColumnFilterDialog>
  </div>
</template>

<script setup name="Crud">
import { computed, getCurrentInstance, provide, reactive, ref, nextTick, unref, watch, onMounted } from 'vue'

import { cloneDeep } from 'lodash'

import { useEventBus } from '../hook/eventBus'
import { useAsyncOptions } from '../hook/asyncOptions'
import { useRandomKey } from '../hook/randomKey'
import { validateNull } from '../utils'
import cryptoJs from 'crypto-js'
import { useRouter } from 'vue-router'
import { DownOutlined, UpOutlined } from '@ant-design/icons-vue'
import Card from '../data/card'
import Form from '../form/form.vue'
import FormItem from '../form/form-item'
import Button from '../basic/button'
import Space from '../basic/space'
import Spin from '../feedback/spin'

// import Icon from '../basic/icon'
import { Row, Col } from '../basic/layout'
import Pagination from '../data/pagination'
import EditDialog from './components/edit-dialog.vue'
import ViewDialog from './components/view-dialog.vue'
import ColumnMenu from './components/column-menu.vue'
import CrudToolbar from './components/crud-toolbar.vue'
// import ColumnFilterDrawer from './components/column-filter-drawer.vue'
import ColumnFilterDialog from './components/column-filter-dialog.vue'

import Table from '../table/index.vue'

import { getComponent, getPlaceholder, getAttrs } from '../utils/dynamic'

const router = useRouter()

// 获取全局事件总线和上下文实例
const {
  eventBus: { on, emit }
} = useEventBus()

const ctx = getCurrentInstance()

// 定义组件发射的事件
const emits = defineEmits([
  'update:searchValue',
  'row-delete',
  'row-save',
  'row-update',
  'after-search',
  'export',
  'update:current'
])

// 监听分页和搜索事件，并触发相应的事件
;['update:pageCurrent', 'update:pageSize', 'after-search'].forEach((method) => {
  on(method, (val) => emits(method, val))
})

// 定义组件的属性
const props = defineProps({
  columns: {
    // 关联列
    type: Array,
    required: true
  },
  searchValue: {
    // 查询条件，返给父级
    type: Object
  },
  search: {
    // 查询方法
    type: Function
  },
  defaultSearchValue: {
    //  模式初始查询条件
    type: Object
  },
  auto: {
    // 是否自动执行查询
    type: Boolean,
    default: true
  },
  controller: {
    // 增删改查 功能控制
    type: Object,
    default: () => ({})
  },

  showPager: {
    // 是否展示页码
    type: Boolean,
    default: true
  },
  beforeDialogOpen: {
    type: Function,
    default: null
  },
  beforeDialogClose: {
    type: Function,
    default: null
  },
  menuWidth: {
    type: [String, Number],
    default: '180px'
  },
  dialogWidth: {
    type: [String, Number],
    default: '80%'
  },
  permission: {
    // 权限
    type: Object,
    default: () => ({})
  },
  toolbar: {}, // 工具栏
  current: {
    // 当前操作行 增删改
  },

  colSpan: {
    type: Number,
    default: 6
  },
  tableAttrs: {
    type: Object,
    default: () => ({})
  },
  formAttrs: {
    type: Object,
    default: () => ({})
  },
  labelWidth: {
    // 搜索栏label宽度
    type: [String, Number],
    default: '80px'
  },
  layout: {
    type: String,
    default: 'vertical'
  },
  size: {
    type: String,
    default: 'small'
  }
})
/**
 * 自定义钩子用于管理表单状态
 * 此钩子主要用于处理搜索表单的状态和行为，包括默认搜索值的处理、搜索值的响应式更新、重置搜索表单、
 * 以及根据搜索条件和列配置动态生成搜索列配置
 */
const useForm = () => {
  // 使用props中的默认搜索值初始化搜索值
  const defaultSearchValue = props.defaultSearchValue

  // 创建一个响应式对象，作为搜索值的桥梁，用于在没有提供searchValue prop时使用
  const searchValueBridge = ref({})

  // 计算属性，用于获取和设置搜索值
  const mySearchValue = computed({
    get() {
      // 如果提供了searchValue prop，则使用它，否则使用桥梁值
      return props.searchValue || searchValueBridge.value
    },
    set(v) {
      // 如果提供了searchValue prop，则通过事件更新它，否则更新桥梁值
      if (props.searchValue) {
        emits('update:searchValue', v)
      } else {
        searchValueBridge.value = v
      }
    }
  })
  // 如果提供了默认搜索值，则在组件初始化时设置搜索值

  watch(
    () => props.defaultSearchValue,
    (v) => {
      if (v) {
        mySearchValue.value = { ...v }
      }
    },
    { immediate: true }
  )

  /**
   * 重置搜索表单到默认值
   * 此函数将搜索值重置为默认搜索值的副本，以避免直接修改默认值
   */
  const reset = async () => {
    mySearchValue.value = { ...defaultSearchValue }
  }

  // 计算属性，用于生成搜索列配置
  const firstSearchColumns = computed(() => {
    // 根据列配置和搜索值过滤并映射搜索列
    return props.columns
      .filter((column) => {
        try {
          // 关联查询条件
          return column.search(mySearchValue.value)
        } catch (e) {
          return column.search && column.search == 1 // 占位分割
        }
      })
      .map((v) => ({
        prop: v.prop,
        label: v.label,
        options: v.options,
        search: v.search,
        ...v.formItem
      }))
  })
  // 计算属性，用于生成搜索列配置
  const searchColumns = computed(() => {
    // 根据列配置和搜索值过滤并映射搜索列
    return props.columns
      .filter((column) => {
        try {
          // 关联查询条件
          return column.search(mySearchValue.value)
        } catch (e) {
          return column.search || column.divier // 占位分割
        }
      })
      .map((v) => ({
        prop: v.prop,
        label: v.label,
        options: v.options,
        search: v.search,
        ...v.formItem
      }))
  })

  // 创建一个响应式布尔值，用于控制搜索表单的展开状态
  const searchExpanded = ref(true)
  // 计算属性，用于判断是否显示搜索表单的展开状态
  const showSearchExpanded = computed(() => props.columns.some((c) => c.search === 2))

  // 监视showSearchExpanded的变化，如果不满足条件则自动折叠搜索表单
  watch(
    showSearchExpanded,
    (v) => {
      if (!v) {
        searchExpanded.value = false
      }
    },
    { immediate: true }
  )

  // 定义函数，用于获取搜索组件
  const getSearchComponent = (column, row, formType) => {
    return getComponent(column, row, formType)
  }

  // 定义函数，用于获取搜索组件的占位符
  const getSearchPlaceholder = (column, row, formType) => {
    return getPlaceholder(column, row, formType)
  }
  // 定义函数，用于获取搜索组件的绑定属性
  const getSearchComponentBinding = (column, row, formType) => {
    return getAttrs(column, row, formType)
    // return {
    //   placeholder: getPlaceholder(column),
    //   options: getOptions(column, row, formType),
    //   ...column.attrs
    // }
  }

  // 返回钩子提供的函数和计算属性
  return {
    mySearchValue,
    reset,
    searchColumns,
    firstSearchColumns,
    getSearchPlaceholder,
    searchExpanded,
    showSearchExpanded,
    getSearchComponent,
    getSearchComponentBinding
  }
}
/**
 * 自定义搜索钩子函数
 * 该函数提供了一整套搜索功能，包括搜索、分页、重置和获取数据等
 * 主要通过组合式API使用ref和reactive创建响应式数据，以及async/await处理异步操作
 */
const useSearch = () => {
  // 表格引用，用于直接访问表格实例
  const tableRef = ref()
  // 控制搜索区域可见性
  const searchVisible = ref(true)
  // 使用useForm钩子管理表单参数，mySearchValue用于搜索值，reset用于重置表单
  const { mySearchValue, reset, ...otheFormParams } = useForm()

  // 加载状态，用于显示加载中指示器
  const loading = ref(false)

  // 分页配置，包括每页大小、当前页、总记录数和可选的每页大小列表
  const page = reactive({
    size: 20,
    current: 1,
    total: 0,
    sizes: [20, 50, 100]
  })

  // 用于存储表格数据的响应式数组
  const tableData = ref([])

  /**
   * 处理搜索按钮点击事件
   * 重置当前页码为1，然后调用搜索函数
   */
  const handleSearchClick = () => {
    page.current = 1
    handleSearch()
  }

  /**
   * 构建搜索参数
   * 此函数可以扩展以添加额外的搜索参数处理逻辑
   */
  const getSearchParams = (params) => {
    return params
  }

  /**
   * 执行搜索操作
   * 根据当前的搜索值、分页信息进行数据查询，并更新表格数据和总记录数
   * 还会触发'after-search'事件，通知父组件搜索完成
   */
  const handleSearch = async () => {
    // const permission = emit('getPermission','query')
    // permissionAssert(getPermission('query'))

    if (loading.value) return tableData.value
    try {
      loading.value = true
      const { current, size } = page
      const data = await props.search({
        ...getSearchParams(mySearchValue.value),
        size,
        current
      })
      const { records, total } = data
      tableData.value = records
      page.total = total
      loading.value = false

      emit('after-search', tableData.value)
    } catch (e) {
      tableData.value = []
      page.total = 0
      loading.value = false
    }
  }

  // 监听'handleSearch'事件以触发搜索
  on('handleSearch', handleSearch)

  /**
   * 处理每页大小变化
   * 更新分页配置，并重新搜索
   */
  const handleSizeChange = (current, size) => {
    page.size = size
    emit('update:pageSize', size)
    handleSearch()
  }

  /**
   * 处理当前页变化
   * 更新分页配置，并重新搜索
   */
  const handleCurrentChange = (current) => {
    page.current = current
    emit('update:pageCurrent', current)
    handleSearch()
  }

  /**
   * 重置表单并重新搜索
   * 使用reset函数重置表单，然后重置当前页码并搜索
   */
  const handleReset = async () => {
    await reset()
    page.current = 1
    handleSearch()
  }

  /**
   * 获取表格数据
   * 返回当前表格数据的副本
   */
  const getData = () => tableData.value

  // 返回搜索相关的方法和属性，以便在组件中使用
  return {
    tableRef,
    page,
    loading,
    tableData,
    handleSearch,
    mySearchValue,
    handleSearchClick,
    handleCurrentChange,
    handleSizeChange,
    handleReset,
    getData,
    searchVisible,
    ...otheFormParams
  }
}

// 当前表格的唯一标识
let key = ''
onMounted(async () => {
  key = `column${router.currentRoute.value.fullPath} ${await cryptoJs.MD5(JSON.stringify(props.columns))}`
})

const useController = () => {
  // 计算属性，用于合并控制器配置
  const myController = computed(() => {
    return {
      // create: false,
      // read: false,
      // update: false,
      // delete: false,
      // filter: true,
      // refresh: true,
      // search: true,
      ...props.controller
    }
  })

  // 定义表格列数组
  const tableColumns = ref([])
  // 获取表格列配置
  const getTableColumns = () => {
    let columns = localStorage.getItem(key)
    if (!columns) {
      columns = props.columns.map((v) => ({
        label: v.label,
        prop: v.prop,
        options: v.options,
        ...v.cell
      }))
    } else {
      columns = JSON.parse(columns)
    }
    columns = columns.filter((column) => {
      try {
        return !column.hide(column, mySearchValue.value)
      } catch (e) {
        return !column.hide
      }
    })

    if (props.virtual && props.tableAttrs.index !== false) {
      columns.unshift({
        prop: 'index',
        label: '序号',
        fixed: columns.some((v) => v.fixed === true || v.fixed === 'left'),
        width: 120
      })
    }
    const hasMenu =
      ['read', 'update', 'delete'].some((v) => myController.value[v]) || ctx.slots.menu
    return hasMenu
      ? columns.concat({
          prop: 'menu',
          label: '操作',
          fixed: 'right',
          width: props.menuWidth,
          align: 'left'
        })
      : columns
  }

  // 更新表格列配置
  const updateTableColumns = () => {
    tableColumns.value = getTableColumns()
  }

  // 存储表头配置
  const saveTableColumns = (val) => {
    try {
      localStorage.setItem(key, JSON.stringify(val))
    } catch (e) {
      console.error(e)
      localStorage.setItem(key, JSON.stringify(ref(val)))
    }
    tableColumns.value = getTableColumns()
  }

  // 使用随机键钩子
  const { randomKey, resetRandomKey } = useRandomKey()

  // 异步获取列配置，并监听列配置变化
  useAsyncOptions(props.columns, () => {
    tableColumns.value = getTableColumns()
    watch(
      () => tableColumns.value,
      () => {
        resetRandomKey()
      }
    )
  })

  // 定义编辑对话框引用
  const editDialogRef = ref(null)
  // 定义查看对话框引用
  const viewDialogRef = ref(null)

  // 添加行
  const rowAdd = (row) => {
    row = cloneDeep(row || {})
    ctx.emit('update:current', row)
    const show = () => editDialogRef.value.show({ row, type: 'add' })
    if (props.beforeDialogOpen) {
      props.beforeDialogOpen(show, 'create', row)
    } else {
      show()
    }
  }
  // 删除行
  const rowDel = (row, index) => {
    ctx.emit('row-delete', row, index)
  }
  // 编辑行
  const rowEdit = (row, index) => {
    row = cloneDeep(row || {})
    ctx.emit('update:current', row)
    const show = () => editDialogRef.value.show({ row, index, type: 'edit' })

    if (props.beforeDialogOpen) {
      props.beforeDialogOpen(show, 'update', row, index)
    } else {
      show()
    }
  }
  // 查看行
  const rowView = (row, index) => {
    row = cloneDeep(row || {})
    ctx.emit('update:current', row)
    const show = () => viewDialogRef.value.show({ row, index })
    if (props.beforeDialogOpen) {
      props.beforeDialogOpen(show, 'read', row, index)
    } else {
      show()
    }
  }

  // 获取权限
  const getPermission = (key, row, index) => {
    if (typeof props.permission === 'function') {
      return props.permission(key, row, index)
    } else if (!validateNull(props.permission[key])) {
      return props.permission[key]
    } else {
      return true
    }
  }

  // 监听获取权限事件
  on('getPermission', getPermission)

  // 返回控制器相关配置和方法
  return {
    myController,
    tableColumns,
    randomKey,
    editDialogRef,
    viewDialogRef,
    rowAdd,
    rowDel,
    rowEdit,
    rowView,
    updateTableColumns,
    saveTableColumns,
    getPermission
  }
}
/**
 * 解析和组织组件插槽
 * 该函数将根据插槽名称的后缀将插槽分类到不同的组中
 * 主要是为了方便管理不同类型的插槽内容
 * @returns {Object} 返回包含分类插槽名称的对象
 */
const useSlot = () => {
  // 初始化插槽组，用于分类存储不同类型的插槽
  const slotGroup = {
    menuSlot: [],
    formSlot: [],
    defaultSlot: [],
    colHeaderSlot: []
  }
  // 获取上下文中的插槽
  const slots = ctx.slots
  // 遍历所有插槽，根据插槽名称的后缀进行分类
  for (const key in slots) {
    if (/Menu$/.test(key)) {
      // 将菜单相关的插槽名称添加到menuSlot数组中
      slotGroup.menuSlot.push(key.replace(/Menu$/, ''))
    } else if (/Form$/.test(key)) {
      // 将表单相关的插槽名称添加到formSlot数组中
      slotGroup.formSlot.push(key.replace(/Form$/, ''))
    } else if (/Header$/.test(key)) {
      // 将表头相关的插槽名称添加到colHeaderSlot数组中
      slotGroup.colHeaderSlot.push(key)
    } else {
      // 将其他类型的插槽名称添加到defaultSlot数组中
      slotGroup.defaultSlot.push(key)
    }
  }
  // 返回分类后的插槽组
  return slotGroup
}

// 以下代码使用自定义的useController和useSearch钩子来初始化组件状态和行为

// 使用useController钩子获取控制器相关的状态和方法
const {
  myController,
  tableColumns,
  randomKey,
  editDialogRef,
  viewDialogRef,
  rowAdd,
  rowDel,
  rowEdit,
  rowView,
  getPermission,
  updateTableColumns,
  saveTableColumns
} = useController()

// 使用useSearch钩子获取搜索相关的状态和方法
const {
  tableRef,
  page,
  loading,
  tableData,
  handleSearch,
  handleSearchClick,
  handleCurrentChange,
  handleSizeChange,
  handleReset,
  getSearchPlaceholder,
  getData,
  mySearchValue,
  searchColumns,
  firstSearchColumns,
  searchExpanded,
  showSearchExpanded,
  getSearchComponent,
  getSearchComponentBinding,
  searchVisible
} = useSearch()

// 调用useSlot函数来获取插槽组
const slotGroup = useSlot

// 提供crud上下文，以便子组件可以注入和使用
provide('crud', {
  crud: ctx,
  columns: props.columns,
  controller: unref(myController),
  rowAdd,
  rowEdit,
  rowDel,
  rowView,
  searchColumns,
  emit: ctx.emit,
  getPermission
})

// 如果设置了自动搜索属性，则在组件挂载后自动执行搜索
if (props.auto) {
  nextTick(handleSearch)
}

// 定义组件暴露的方法，以便父组件可以访问和调用
defineExpose({
  handleSearch,
  handleReset,
  getData,
  rowAdd,
  rowEdit,
  rowDel,
  rowView,
  getPermission,
  myController
})

// 定义筛选器引用
const filterRef = ref(null)

// 定义工具栏控制器方法
const toolbarController = {
  // 显示筛选器
  filter() {
    filterRef.value.handleShow(key)
  },
  // 切换搜索可见性
  toggle() {
    searchVisible.value = !searchVisible.value
  },
  // 刷新数据
  refresh() {
    console.log(mySearchValue.value)
    handleSearch()
  },
  // 导出数据
  export(done) {
    emits('export', mySearchValue.value, page, done)
  }
}
</script>

<style lang="scss">
.c-crud {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;

  .c-crud-header {
    flex-shrink: 0;
    // display: flex;
    // justify-content: space-between;
    // margin-bottom: 12px;
    // line-height: 32px;
    // border: 1px solid var(--el-border-color);
    // padding: 12px 16px;
    // border-radius: 4px;
    // background: #fff;
    // background: var(--el-color-bg-dark);
    // box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);

    .c-form-item:not(.crud-search-item__menu) {
      //margin-bottom: 12px;
      // width: 100%;

      .ant-form-item-control {
        > *:not(.ant-button):not(.ant-space) {
          width: 100%;
        }
      }

      .ant-picker {
        width: 100%;
      }
    }

    .expendIcon {
      color: #081225;
      opacity: 0.25;
    }

    .crud-search-item__menu {
      margin-bottom: 0;

      .ant-form-item-control-input-content {
        display: flex;
        justify-content: flex-end;
      }

      &.unexpand {
        margin-bottom: 12px;
        .ant-form-item-label {
          height: 0;
        }
      }
    }
  }

  .c-crud-toolbar {
    display: flex;
    justify-content: space-between;

    .c-crud-toolbar__left {
      display: flex;
      align-items: center;

      .c-crud-toolbar_name {
        font-size: 16px;
        line-height: 22px;
      }
    }
  }

  .c-crud-body {
    flex-grow: 1;
    flex-shrink: 1;
    // margin-bottom: 20px;
    overflow: auto;
    overflow-x: hidden;
    position: relative;
    border-radius: 4px;
    box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    // .el-auto-resizer {
    //   flex-grow: 1;
    // }
  }

  .c-crud-footer {
    flex-shrink: 0;
    display: flex;
    justify-content: space-between;

    margin-top: 12px;

    .c-crud-footer__extra {
      flex-grow: 1;
      padding: 14px 0;
    }

    .c-pagination {
      flex-shrink: 0;
    }
  }

  // .c-crud-header__left {
  //   display: flex;
  // }

  // .crud-header__extra {
  //   margin-bottom: 18px;
  //   flex-shrink: 0;
  //   display: flex;
  //   justify-content: space-between;
  // }

  // .crud-title {
  //   font-weight: bold;
  //   font-size: 16px;
  //   color: var(--el-text-color-primary);
  //   margin-bottom: 12px;
  // }
  // .el-form-item__divider {
  //   width: 100%;
  // }
  .crud-search-item__multiSearch {
    .ant-form-item-label {
      display: none;
    }
  }
}
</style>
