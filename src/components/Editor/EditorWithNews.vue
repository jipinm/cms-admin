<template>
  <Editor
    v-bind="$attrs"
    @onInfoMenu="handleOnInfoMenu"
  ></Editor>
  <InsertInfoNews ref="infoRef" @confirm="handleInsert"></InsertInfoNews>
</template>

<script setup name="EditorWithNews">
import Editor from './index.vue'
import InsertInfoNews from './components/InsertInfoNews.vue'

const infoRef = ref(null)
let _editor
let _selection
let useExec

function handleInsert(data) {
  if (!data.id) return
  const _node = createNode(data)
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
  const urlFlag = `info_news?type=${data.type}&id=${data.id}`
  return {
    type: 'link',
    url: urlFlag,
    children: [{ text: data.text, color: '#2E5CF6' }]
  }
}

</script>

<style scoped lang="scss">

</style>