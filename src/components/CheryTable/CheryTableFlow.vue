<template name="chery-table">
  <Chery-search
    v-if="props.useSearch"
    v-model="queryForm"
    :column="props.column"
    :btnList="btnList"
    @query="query"
    @resetQuery="resetQuery"
    @addQuery="addQuery"
    @downloadQuery="downloadQuery"
    @downloadTemplate="downloadTemplateQuery"
    @importTemplate="importTemplateQuery"
  ></Chery-search>
  <!-- <a-alert :message="selectTitle" type="warning" show-icon :closable="false" /> -->
  
  <slot name="addAndTotal"></slot>
  <a-table
    :data-source="dataSet"
    :columns="state.column"
    :row-selection="rowSelection"
    bordered
    :loading="state.loading"
    :scroll="tableWidth"
    :pagination="pageObj"
    @change="pageChange"
    @resize-column="handleResizeColumn"
  >


    <template #bodyCell="{ column, record }">
      <template v-if="column.type == 'boolean'">
        <chery-switch v-model="record[column.dataIndex]" :disabled="true" />
      </template>
      <template v-else-if="column.type == 'input'">
        <span>{{ record[column.dataIndex] }}</span>
      </template>
      <template v-else-if="['date', 'rangeDate', 'singleDate'].includes(column.type)">
        {{
          column.valuetype == 'timestamp'
            ? dayjs(Number(record[column.dataIndex])).format(column.format)
            : record[column.dataIndex]
        }}
      </template>
      <template v-else-if="column.type === 'select'">
        <a-tag
          v-if="column.translate == undefined || column.translate == true"
          :type="record[column.dataIndex] == 0 ? 'danger' : 'primary'"
          >{{
            column.options?.find((item) => item.value == record[column.dataIndex])?.label
          }}</a-tag
        >
        <view v-else>{{ record[column.dataIndex] }}</view>
      </template>
      <template v-else-if="column.type === 'operations'">
        <template v-for="opt in option">
          <a-button
            :key="opt.key"
            type="link"
            size="small"
            v-if="opt.key !== 'del'"
            @click="handleClick(opt, record)"
          >
            {{ opt.optionName }}
          </a-button>
        </template>
      </template>      
    </template>
    <template
      #customFilterDropdown="{ }"
    >
      <div class="config">
        <!-- <div style="padding: 15px; height: 500px">customFilterDropdown</div> -->
        <div class="rows">
          <div class="tit">左边固定</div>
          <div class="content">左侧固定区域</div>
        </div>
        <div class="rows">
          <div class="tit">自由列</div>
          <div class="item">
            <div class="content2" v-for="i in props.column" :key="i.key" @click="handleFilter(i,selectedItems)">
              <div class="right"><HolderOutlined />{{ i.title }} {{i.fieldStatue}}</div>
              <div class="left">
                <EyeOutlined v-if="i.fieldStatue==='show'" />
                <EyeInvisibleOutlined v-else/></div>
            </div>
          </div>
        </div>
        <div class="rows">
          <div class="tit">右边固定</div>
          <div class="content">右侧固定区域</div>
        </div>

        <div class="footer">
          <a-button
            type="primary"
            size="small"
            style="width: 90px; margin-right: 8px"
            @click="handleconfirm"
          >
            <template #icon><SearchOutlined /></template>
            确定
          </a-button>
          <a-button size="small" style="width: 90px" @click="handleCancel(selectedItems)">
            取消
          </a-button>
        </div>
      </div>
    </template>
    <template #customFilterIcon="{ filtered }">
      <FilterFilled :style="{ color: filtered ? '#108ee9' : undefined }" />
    </template>
  </a-table>

  <a-modal v-model:open="open" :title="whatTitle()" width="80vw" @cancel="toClose" @ok="toSave">
    <CheryAdd
      ref="addRef"
      v-model:addQueryForm="addQueryForm"
      :column="props.column"
      :modalState="modalState"
      :rules="rules"
      :blackList="props.blackList"
      v-model:loading="btnloading"
      @toClose="toClose"
      @toSave="toSave"
      ><slot :flowData="addQueryForm"></slot></CheryAdd>
  </a-modal>
</template>
<script setup name="table">
  import CherySearch from './components/chery-search.vue'
  import CheryAdd from './components/chery-add.vue'
  import CherySwitch from './components/form/chery-switch.vue'
  import { message } from 'ant-design-vue'
  import { ref, onMounted, reactive, nextTick, computed, inject } from 'vue'
  import dayjs from 'dayjs'

  import {
    SearchOutlined,
    EyeOutlined,
    EyeInvisibleOutlined,
    HolderOutlined,
    FilterFilled
  } from '@ant-design/icons-vue'

   const addRef = ref(null)
  const queryForm = reactive({})
  const addQueryForm = reactive({})
  const rules = reactive({})
  const emit = defineEmits('toSave')
  const state = reactive({
    loading: false,
    column: []
  })
  const pageObj = reactive({
    current: 1,
    pageSize: 10,
    total: 0
  });



  const dataSet = ref([])
  // modalState: 对话框状态，100表示新增，010表示编辑，001表示审核
  const modalState = ref('100')
  const open = ref(false)
  const btnloading = ref(false)
  const field2Type = {}
  const DateSplitArr = {} // 将日期字段拆分成对于的范围传给后端查询
  let selectedItems = []
  const fetchlist = inject('fetchlist')
  const addData = inject('addData')
  const editData = inject('editData')
  const download = inject('download')
  const downloadTemplate = inject('downloadTemplate')
  const importTemplate = inject('importTemplate')
  const btnList = reactive({
    list: true,
    add: !!addData,
    down: !!download,
    template: !!downloadTemplate,
    importTemplate: !!importTemplate,
  })

  const props = defineProps({
    showSelection: {
      type: Boolean,
      default: ()=> {
        return true
      }
    },
    column: {
      type: Array,
      default: () => {
        return []
      }
    },
    option: {
      type: Array,
      default: () => {
        return []
      }
    },
    selection: {
      type: Boolean,
      default: false
    },
    topMenu: {
      type: Boolean,
      default: true
    },
    extCommit: {
      type: Boolean,
      default: false
    },
    // 新增，编辑，审核页面的字段黑名单，如果prop在黑名单内则disable
    blackList: {
      type: Object,
      default: () => {
        return {
          add: [],
          edit: [],
          audit: []
        }
      }
    },
    // useSearch控制table是否使用search组件，有的页面需要自定义search组件
    useSearch: {
      type: Boolean,
      default: true
    }
  })

  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    // console.log('selectedKeys, confirm, column.dataIndex', selectedKeys, confirm, dataIndex)
  }

  const tableWidth = computed(() => {
    return { x: props.column.length * 150, y: 400 }
  })

  const rowSelection = !props.showSelection?null:reactive({
    
    selectedRowKeys: [],
    onChange: (selectedRowKeys) => {
      rowSelection.selectedRowKeys = selectedRowKeys
    }
  })

  const handleFilter=(item, selectedItems) => {
    selectedItems.push(item)
    if(item.fieldStatue==='hidden') {
      item.fieldStatue="show"
    }else{
      item.fieldStatue="hidden"
    }
  }
  const handleconfirm = () => {
    upDate();
    selectedItems = [];
  }
  const handleCancel = (items) => {
    items.forEach(item=> {
      if(item.fieldStatue==='hidden') {
        item.fieldStatue="show"
      }else{
        item.fieldStatue="hidden"
      }
    })
    selectedItems = [];
    // state.column[state.column.length - 1].customFilterDropdown = false
  }

  const downloadQuery = () => {
    download({
      ...queryForm
    }).then((blob) => {
      // 创建一个 DOMString，其中包含一个表示参数中传入的 Blob 对象的 URL
      const blobUrl = URL.createObjectURL(blob)
      // 创建一个a标签元素用于模拟下载，并设置相关属性
      const a = document.createElement('a')
      a.style.display = 'none'
      a.href = blobUrl
      // 设置下载文件的名称
      a.download = 'download.xls'
      // 将a标签添加到文档中
      document.body.appendChild(a)
      // 模拟点击a标签实现下载
      a.click()
      // 释放blobUrl对象
      URL.revokeObjectURL(blobUrl)
    })
  }
  const downloadTemplateQuery = () => {
    downloadTemplate().then((blob) => {
      // 创建一个 DOMString，其中包含一个表示参数中传入的 Blob 对象的 URL
      const blobUrl = URL.createObjectURL(blob)
      // 创建一个a标签元素用于模拟下载，并设置相关属性
      const a = document.createElement('a')
      a.style.display = 'none'
      a.href = blobUrl
      // 设置下载文件的名称
      a.download = 'template.xls'
      // 将a标签添加到文档中
      document.body.appendChild(a)
      // 模拟点击a标签实现下载
      a.click()
      // 释放blobUrl对象
      URL.revokeObjectURL(blobUrl)
    })
  }
  const importTemplateQuery = (file) => {
    const formData = new FormData()
    formData.append('file', file)
    importTemplate(formData).then((res) => {
      // console.log(res)
    })
    return false
  }
  const addQuery = () => {
    for (const key in addQueryForm) {
      addQueryForm[key] = ''
    }

    nextTick(() => {
      open.value = true
      modalState.value = '100'
    })
  }

  const stateToTitle = {
    '100': '新增',
    '010': '编辑',
    '001': '审核',
    '101': '新建目标'
  }

  const pageChange = (page) => {
    pageObj.current = page.current
    pageObj.pageSize = page.pageSize
    getFetchLits()
  }

  const whatTitle = () => {
    return stateToTitle[modalState.value]
  }

  const toClose = () => {
    addRef.value.resetForm()
    open.value = false
    // 关闭时清空表单
    for (const key in addQueryForm) {
      addQueryForm[key] = ''
    }
    getFetchLits()
  }

  const query = () => {
    pageObj.current = 1
    for (const key in queryForm) {
      if (Object.prototype.hasOwnProperty.call(queryForm, key)) {
        // 通过读取配置里面的daterange，来判断后端接口需要我们传入的查询范围字段，再根据设置的数据类型：timestamp 进行数组转换
        if (DateSplitArr[key]) {
          const [start, end] = queryForm[key]
          // 如果本来就没有填time字段，就不需要做转换
          if (!queryForm[key].length) continue
          if (DateSplitArr[key][2] == 'timestamp') {
            // 请求时间为毫秒
            queryForm[DateSplitArr[key][0]] = dayjs(start).unix() * 1000
            queryForm[DateSplitArr[key][1]] = dayjs(end).unix() * 1000
          } else {
            queryForm[DateSplitArr[key][0]] = start
            queryForm[DateSplitArr[key][1]] = end
          }
        }else {
          if(key === 'year') {
            // datepicker时 处理时间戳
            // queryForm[key] = new Date()
          }
        }
      }
    }


    // queryForm.startCreateTime = startTime
    // queryForm.createTime = endTime

    getFetchLits()
  }

  const resetQuery = () => {
    pageObj.current = 1
    for (const key in queryForm) {
      queryForm[key] = ''
    }

    getFetchLits()
  }

  const columnOption = computed(() => {
    let arr = []
    props.column.forEach((item) => {
      if (item.fieldStatue == 'show') {
        item.show = true
        arr.push(item)
      }
    })
    return arr
  })

  const selectTitle = computed(() => {
    return `已选中 ${rowSelection.selectedRowKeys.length || 0} 项`
  })

  const toSave = async () => {
    try {
      const valid = await addRef.value.validateForm()
      const submitForm = await JSON.parse(JSON.stringify(addQueryForm))
      emit('toSave', submitForm, props.modalState)

      btnloading.value = false
    } catch (error) {
      console.error('form validate error:', error)
      return
    }
    // 增加单个日期转换为时间戳功能
    const submitForm = await JSON.parse(JSON.stringify(addQueryForm))
    for (const key in submitForm) {
      if (field2Type[key] === 'singleDate') {
        submitForm[key] = dayjs(submitForm[key]).valueOf()
      }
    }
    if (props.extCommit) {
      emit('toSave', { ...addQueryForm })
      btnloading.value = false
    } else {
      if (modalState.value === '100') {
        addData(submitForm)
          .then((res) => {
            if (res.code == 0) {
              message.success('添加成功')
              toClose()
              getFetchLits()
            }
          })
          .catch(() => {
            message.error('添加失败')
          })
          .finally(() => {
            btnloading.value = false
          })
      } else if (modalState.value === '010') {
        editData(submitForm)
          .then((res) => {
            if (res.code == 0) {
              message.success('修改成功')
              toClose()
              getFetchLits()
            }
          })
          .catch(() => {
            message.error('编辑失败')
          })
          .finally(() => {
            btnloading.value = false
          })
      }
    }
    toClose()
  }
  const handleClick = (opt, record) => {
    if (opt.preprocess) opt.preprocess(record)
    if (opt.key == 'audit') toAudit(record)
    else opt.key == 'edit' ? toEdit(record) : opt.bindFun(record)
  }
  const toEdit = (row) => {
    // 实现编辑回显
    open.value = true
    modalState.value = '010'
    let temp = props.column.map((item) => {
      if (item.isAdded) {
        return item.dataIndex
      }
    })
    for (const key in row) {
      if (temp.includes(key)) {
        addQueryForm[key] = row[key]
      }
    }
    // 将时间戳转化为Date
    props.column.forEach((item) => {
      if (item.type === 'singleDate') {
        addQueryForm[item.dataIndex] = dayjs(Number(row[item.dataIndex]))
      }
    })
  }
  const toAudit = (row) => {
    // 实现审核回显
    open.value = true
    modalState.value = '001'
    let temp = props.column.map((item) => {
      if (item.isAdded) {
        return item.dataIndex
      }
    })
    for (const key in row) {
      if (temp.includes(key)) {
        addQueryForm[key] = row[key]
      }
    }
  }

  const getFetchLits = async () => {
    // 请求时状态要从true和false改为0和1
    let submitForm = { ...queryForm }
    for (const key in submitForm) {
      if (field2Type[key] === 'date') {
        submitForm[key] = new Date(submitForm[key])
      }
    }
    Object.keys(queryForm).forEach((key) => {
      if (queryForm[key] === true) submitForm[key] = 1
      else if (queryForm[key] === false) submitForm[key] = 0
      else submitForm[key] = queryForm[key]
    })
    setKeys()
    if (!fetchlist) return
    state.loading = true
    submitForm = {
      ...submitForm,
      current: pageObj.current,
      size: pageObj.pageSize
    }
    try {
      const res = await fetchlist(submitForm);
  
      if (res.code == 200||res.code == 0) {
        const data = res.data.records ? res.data.records : res.data.rows
        pageObj.total = res.data.total
        dataSet.value = data.map((item) => {
          for (const key in item) {
            if (Object.prototype.hasOwnProperty.call(item, key)) {
              if (field2Type[key] == 'boolean') {
                // 接口值0和1要转换为true和false
                if (['0', '1'].includes(item[key]))
                  item[key] = Number(item[key]) === 0 ? false : true
                else item[key] = !!item[key]
              }
            }
          }
          return item
        })
        pageObj.current = res.data.current
        pageObj.total = res.data.total
      }
    } finally {
      state.loading = false
    }
    setKeys()
  }

  const setKeys = () => {
    // setTimeout(() => {
    //   dataSet.value.map((item, index) => {
    //     item.key = item.id + '' + index
    //   })
    // })
  }

  const upDate = () => {
    state.column = props.column.filter((item) => item.fieldStatue === 'show')

    state.column.forEach((item)=>{
      item.resizable= true;
      // item.width = 200
    })
    if (props.option.length > 0) {
      state.column.push({
        title: '操作',
        dataIndex: 'operations',
        fieldStatue: 'show',
        type: 'operations',
        onFilterDropdownOpenChange: (visible) => {}
      })
    }
    state.column[state.column.length - 1].customFilterDropdown = true
  }

  const handleResizeColumn = (w,col) => {
    localStorage.setItem(col.dataIndex, w)
    col.width = w
  } 

  onMounted(async () => {
    //获取每个字段的类型
    props.column.map((item) => {
      if (item.isSearch) {
        queryForm[item.dataIndex] = ''
      }

      if (item.isAdded) {
        addQueryForm[item.dataIndex] = ''
      }

      field2Type[item.dataIndex] = item.type

      if (item.type == 'rangeDate') {
        DateSplitArr[item.dataIndex] = [...item.searchKey, item.valuetype]
      }
    })

    upDate();
    state.column.forEach(item=> {
      if(localStorage.getItem(item.dataIndex)){
        item.width = Number(localStorage.getItem(item.dataIndex))
      }
    })
    await getFetchLits();
  })
  defineExpose({
    dataSet,
    toClose
  })
</script>

<style scoped>
  .config {
    padding: 10px 20px;
    -webkit-user-select: none; /* Safari */
    -moz-user-select: none; /* Firefox */
    -ms-user-select: none; /* IE10+/Edge */
    user-select: none; /* Standard */
    .rows {
      .tit {
        color: rgba(0, 0, 0, 0.45);
        font-size: 13px;
      }
      .content {
        width: 200px;
        height: 30px;
        border: 1px dotted #ccc;
        margin: 5px 0;
        font-size: 15px;
        color: rgba(0, 0, 0, 0.75);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .content2 {
        display: flex;
        justify-content: space-between;
        align-content: center;
        color: rgba(0, 0, 0, 0.75);
        font-size: 15px;
        padding: 2px 5px;
        &:hover {
          cursor: pointer;
          box-shadow:
            0px 12px 32px 4px rgba(0, 0, 0, 0.1),
            0px 8px 20px rgba(0, 0, 0, 0.15);
        }
      }
    }
    .footer {
      margin: 15px 0 10px 0;
      display: flex;
      justify-content: space-between;
    }
  }
</style>
