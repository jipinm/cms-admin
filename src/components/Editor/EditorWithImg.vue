<!--
 * @Date: 2024-11-04 17:13:32
 * @LastEditTime: 2024-11-18 13:46:02
 * @FilePath: /core-ui/src/components/Editor/EditorWithImg.vue
 * @Description: 插入文字和图片
-->
<template>
  <Editor v-bind="$attrs" @onInfoMenu="handleOnInfoMenu"></Editor>
  <InsertInfoImg ref="infoRef" @confirm="handleInsert"></InsertInfoImg>
</template>

<script setup name="EditorWithNews">
import Editor from './index.vue'
import InsertInfoImg from './components/InsertInfoImg.vue'

const infoRef = ref(null)
let _editor
let _selection
let useExec

function handleInsert(data) {
  const _node = createNode(data)
  console.log(_node, '_node')
  const { anchor, focus } = _selection
  if (useExec) {
    const { clear, getPath, setNode } = useExec()
    setNode && setNode(_node)
    clear && clear()
    return
  }
  _editor.select(_selection)
  // 链接前后插入空格，方便操作
  _editor.insertText(' ')
  _editor.insertText(' ')
  const newSelection = {
    anchor: { path: [...anchor.path], offset: anchor.offset + 1 },
    focus: { path: [...focus.path], offset: focus.offset + 1 }
  }
  _editor.select(newSelection)
  _editor.insertNode(_node)
  _editor.deselect() //取消选区
}

function handleOnInfoMenu(editor, fn) {
  useExec = fn
  _editor = _editor || editor
  _selection = _editor.selection
  infoRef.value?.show()
}

function createNode(data) {
  console.log('🚀 ~ createNode ~ data:', data)
  const linkData = {
    jumpType: data.jumpType,
    linkUrl: data.linkUrl
  }
  // const urlFlag = encodeURIComponent(JSON.stringify(linkData))
  const urlFlag = `${data.jumpType},${data.linkUrl}`
  console.log('🚀 ~ createNode ~ urlFlag:', urlFlag)
  if (data.insertType === 'word') {
    return {
      type: 'link',
      url: urlFlag,
      children: [{ text: data.text, color: '#2E5CF6' }]
    }
  } else if (data.insertType === 'image') {
    return {
      type: 'image',
      src: data.absoluteUrl,
      href: urlFlag,
      children: [{ text: '' }]
    }
  }
}
</script>
