<template>
  <div class="icon-selector w100 h100">
    <a-popover
      placement="bottom"
      overlayClassName="icon-selector-popper-20241016"
      trigger="click"
      v-model:open="visible"
    >
      <a-input
        v-model:value="state.fontIconSearch"
        :placeholder="state.fontIconPlaceholder"
        :allowClear="clearable"
        :disabled="disabled"
        :size="size"
        ref="inputWidthRef"
        @clear="onClearFontIcon"
        @focus="onIconFocus"
        @blur="onIconBlur"
      >
        <template #addonBefore>
          <span class="text-[14px]"
            ><SvgIcon :name="!state.fontIconPrefix ? 'ant-' + prepend : state.fontIconPrefix"
          /></span>
          <!-- <component
            :is="!state.fontIconPrefix ? 'anticon-' + prepend : state.fontIconPrefix"
            class="font14"
          /> -->
        </template>
      </a-input>
      <template #title>
        <div class="icon-selector-warp">
          <div class="icon-selector-warp-title">
            {{ title || '请选择图标' }}
            <a-button class="ml-2" size="mini" type="link" @click="onClearFontIcon">
              清空
            </a-button>
          </div>
          <a-tabs v-model:activeKey="state.fontIconTabActive" @tab-click="onIconClick">
            <a-tab-pane lazy tab="ali" key="ali">
              <IconList
                :list="fontIconSheetsFilterList"
                :empty="emptyDescription || '无相关图标'"
                :prefix="state.fontIconPrefix"
                @get-icon="onColClick"
              />
            </a-tab-pane>
            <a-tab-pane lazy tab="ant" key="ant">
              <IconList
                :list="fontIconSheetsFilterList"
                :empty="emptyDescription || '无相关图标'"
                :prefix="state.fontIconPrefix"
                @get-icon="onColClick"
              />
            </a-tab-pane>
          </a-tabs>
        </div>
      </template>
    </a-popover>
  </div>
</template>

<script setup name="iconSelector">
  import { defineAsyncComponent, ref, reactive, onMounted, nextTick, computed, watch } from 'vue'
  import SvgIcon from '@/components/SvgIcon/index'
  import { antIconNames, getIconFontNames } from '@/utils/icon'
  import IconList from './list'
  // import '/@/theme/iconSelector.scss'
  // 定义父组件传过来的值
  const props = defineProps({
    // 输入框前置内容
    prepend: {
      type: String,
      default: () => 'SkinOutlined'
    },
    // 输入框占位文本
    placeholder: {
      type: String
      // default: () => ''
    },
    // 输入框占位文本
    size: {
      type: String,
      default: () => 'default'
    },
    // 弹窗标题
    title: {
      type: String
      // default: () => ''
    },
    // 禁用
    disabled: {
      type: Boolean,
      default: () => false
    },
    // 是否可清空
    clearable: {
      type: Boolean,
      default: () => true
    },
    // 自定义空状态描述文字
    emptyDescription: {
      type: String
      // default: () => '无相关图标'
    },
    // 双向绑定值，默认为 modelValue，
    // 参考：https://v3.cn.vuejs.org/guide/migration/v-model.html#%E8%BF%81%E7%A7%BB%E7%AD%96%E7%95%A5
    // 参考：https://v3.cn.vuejs.org/guide/component-custom-events.html#%E5%A4%9A%E4%B8%AA-v-model-%E7%BB%91%E5%AE%9A
    modelValue: String
  })
  // 定义子组件向父组件传值/事件
  const emit = defineEmits(['update:modelValue', 'get', 'clear'])
  // 引入组件
  // 定义变量内容
  const visible = ref(false)
  const inputWidthRef = ref()
  const state = reactive({
    fontIconPrefix: '',
    fontIconWidth: 0,
    fontIconSearch: '',
    fontIconPlaceholder: '',
    fontIconTabActive: 'ali',
    fontIconList: {
      ali: [],
      ele: [],
      ant: [],
      awe: [],
      local: []
    }
  })
  // 处理 input 获取焦点时，modelValue 有值时，改变 input 的 placeholder 值
  const onIconFocus = () => {
    if (!props.modelValue) return false
    state.fontIconSearch = ''
    state.fontIconPlaceholder = props.modelValue
  }
  // 处理 input 失去焦点时，为空将清空 input 值，为点击选中图标时，将取原先值
  const onIconBlur = () => {
    const list = fontIconTabNameList()
    setTimeout(() => {
      const icon = list.filter((icon) => icon === state.fontIconSearch)
      if (icon.length <= 0) state.fontIconSearch = ''
    }, 300)
  }
  // 图标搜索及图标数据显示
  const fontIconSheetsFilterList = computed(() => {
    const list = fontIconTabNameList()
    if (!state.fontIconSearch) return list
    let search = state.fontIconSearch.trim().toLowerCase()
    return list.filter((item) => {
      if (item.toLowerCase().indexOf(search) !== -1) return item
    })
  })
  // 根据 tab name 类型设置图标
  const fontIconTabNameList = () => {
    let iconList = []
    if (state.fontIconTabActive === 'ali') iconList = state.fontIconList.ali
    else if (state.fontIconTabActive === 'ele') iconList = state.fontIconList.ele
    else if (state.fontIconTabActive === 'ant') iconList = state.fontIconList.ant
    else if (state.fontIconTabActive === 'awe') iconList = state.fontIconList.awe
    else if (state.fontIconTabActive === 'local') iconList = state.fontIconList.local
    return iconList
  }
  // 处理 icon 双向绑定数值回显
  const initModeValueEcho = () => {
    if (props.modelValue === '')
      return (state.fontIconPlaceholder = props.placeholder || '请输入内容搜索图标或者选择图标')
    state.fontIconPlaceholder = props.modelValue
    state.fontIconPrefix = props.modelValue
  }
  // 处理 icon 类型，用于回显时，tab 高亮与初始化数据
  const initFontIconName = () => {
    let name = 'ali'
    if (!props.modelValue) {
      return name
    }
    if (props.modelValue.indexOf('icon-') > -1) name = 'ali'
    else if (props.modelValue.indexOf('ele-') > -1) name = 'ele'
    else if (props.modelValue.indexOf('ant-') > -1) name = 'ant'
    else if (props.modelValue.indexOf('fa') > -1) name = 'awe'
    else if (props.modelValue.indexOf('local') > -1) name = 'local'
    // 初始化 tab 高亮回显
    state.fontIconTabActive = name
    return name
  }
  // 初始化数据
  const initFontIconData = async (name) => {
    if (name === 'ant') {
      // ant design 图标
      if (state.fontIconList.ant.length > 0) return
      state.fontIconList.ant = antIconNames.list.map((val) => val.name)
    }
    if (name === 'ali') {
      // ant design 图标
      if (state.fontIconList.ali.length > 0) return
      const { list } = await getIconFontNames()
      // debugger
      state.fontIconList.ali = list.map((val) => val)
    }
    // 初始化 input 的 placeholder
    // 参考（单项数据流）：https://cn.vuejs.org/v2/guide/components-props.html?#%E5%8D%95%E5%90%91%E6%95%B0%E6%8D%AE%E6%B5%81
    state.fontIconPlaceholder = props.placeholder || '请输入内容搜索图标或者选择图标'
    // 初始化双向绑定回显
    initModeValueEcho()
  }
  // 图标点击切换
  const onIconClick = (paneName) => {
    initFontIconData(paneName)
    inputWidthRef.value.focus()
  }
  // 获取当前点击的 icon 图标
  const onColClick = (v) => {
    state.fontIconPlaceholder = v
    state.fontIconPrefix = v
    emit('get', state.fontIconPrefix)
    emit('update:modelValue', state.fontIconPrefix)
    inputWidthRef.value.focus()
    visible.value = false
  }
  // 清空当前点击的 icon 图标
  const onClearFontIcon = () => {
    state.fontIconPrefix = ''
    emit('clear', state.fontIconPrefix)
    emit('update:modelValue', state.fontIconPrefix)
  }
  // 获取 input 的宽度
  // const getInputWidth = () => {
  //   nextTick(() => {
  //     debugger
  //     if (inputWidthRef.value) {
  //       state.fontIconWidth = inputWidthRef.value.$el.offsetWidth
  //     }
  //   })
  // }
  // 监听页面宽度改变
  // const initResize = () => {
  //   window.addEventListener('resize', () => {
  //     getInputWidth()
  //   })
  // }
  // 页面加载时
  onMounted(() => {
    initFontIconData(initFontIconName())
    // initResize()
    // getInputWidth()
  })
  // 监听双向绑定 modelValue 的变化
  watch(
    () => props.modelValue,
    () => {
      initModeValueEcho()
      initFontIconName()
    }
  )
</script>
<style lang="less">
  .icon-selector-popper-20241016 {
    /* padding: 0 !important; */
    width: 600px;
    overflow: hidden;
    .ant-popover-inner {
      padding: 0;
    }
    .ant-popconfirm-message-icon {
      display: none;
    }
    .ant-popconfirm-message-title {
      margin-left: 0;
    }
  }
</style>
<style lang="less" scoped>
  .icon-selector-warp {
    height: 296px;
    overflow: hidden;
    position: relative;
    .icon-selector-warp-title {
      position: absolute;
      height: 46px;
      line-height: 46px;
      left: 15px;
      z-index: 6;
    }
    :deep(.ant-tabs-nav-wrap) {
      justify-content: flex-end;
      padding: 0 15px;
    }
  }
</style>
