<template name="JsonInput">
  <a-button :disabled="disabled" v-if="format" style="margin-bottom: 20px;" type="primary" @click="toFormat">格式化</a-button>
  <Codemirror
    v-model:value="jsonStr"
    :options="cmOptions"
    :height="height"
    border
  />
</template>

<script setup>
  // 引入CodeMirror和基础样式
  import Codemirror from 'codemirror-editor-vue3'
  import "codemirror/lib/codemirror.css";
  // JSON代码高亮需要由JavaScript插件支持
  import "codemirror/mode/javascript/javascript.js";
  // 选择IDEA主题样式，还有其他很多主题可选
  import "codemirror/theme/idea.css";
  // 支持使用Sublime快捷键
  import "codemirror/keymap/sublime.js";
  // 搜索功能的依赖
  import "codemirror/addon/dialog/dialog.js";
  import "codemirror/addon/dialog/dialog.css";
  // 支持搜索功能
  import "codemirror/addon/search/search";
  import "codemirror/addon/search/searchcursor.js";
  // 支持各种代码折叠
  import "codemirror/addon/fold/foldgutter.css";
  import "codemirror/addon/fold/foldcode.js";
  import "codemirror/addon/fold/foldgutter.js";
  import "codemirror/addon/fold/brace-fold.js";
  import "codemirror/addon/fold/comment-fold.js";
  // 支持代码区域全屏功能
  import "codemirror/addon/display/fullscreen.css";
  import "codemirror/addon/display/fullscreen.js";
  // 支持括号自动匹配
  import "codemirror/addon/edit/matchbrackets.js";
  import "codemirror/addon/edit/closebrackets.js";
  // 支持代码自动补全
  import "codemirror/addon/hint/show-hint.css";
  import "codemirror/addon/hint/show-hint.js";
  import "codemirror/addon/hint/anyword-hint.js";
  // 行注释
  import "codemirror/addon/comment/comment.js";
  // JSON错误检查
  import "codemirror/addon/lint/lint.css";
  import "codemirror/addon/lint/lint.js";
  // 需要依赖全局的jsonlint，不是很优雅
  import "codemirror/addon/lint/json-lint.js";
  //及时自动更新，配置里面也需要设置autoRefresh为true
  import 'codemirror/addon/display/autorefresh';
  // 引入jsonlint
  import jsonlint from "jsonlint-mod";
  window.jsonlint = jsonlint;
  
  import { message } from 'ant-design-vue';
  
  const props = defineProps({
		modelValue: {
			type: String,
			default: ''
		},
    height: {
			type: String,
			default: '400px'
    },
    format: {
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: false
    }
  })
	// const jsonStr = ref(props.modelValue)

  const jsonStr = computed({
    get: () => props.modelValue,
    set: (val) => {
      emit('update:modelValue', val)
    }
  })

	const emit = defineEmits(['update:modelValue'])

  const cmOptions = {
    mode: "application/json",
    theme: "default",
    smartIndent: true,
    styleActiveLine: true,
    indentUnit: 2,
    readOnly: props.disabled,
    lineNumbers: true,
    lineWiseCopyCut: true,
    gutters: ["CodeMirror-lint-markers", "CodeMirror-foldgutter", "CodeMirror-lint-markers"],
    lint: true,
    lineWrapping: true, // 启用自动换行  
    matchBrackets: true,
    autoCloseBrackets: true
  }

  const isLegal = () => {
    try {
      JSON.stringify(JSON.parse(jsonStr.value))
      return true
    } catch {
      message.error('该字符串不满足json格式')
      return false
    }
  }

  const toFormat = () => {
    try {
      emit('update:modelValue', JSON.stringify(JSON.parse(jsonStr.value), null ,2))
      message.success('格式化成功')
    } catch (error) {
      message.error('该字符串不满足json格式')
    }
  }

  defineExpose({
    isLegal
  })
</script>