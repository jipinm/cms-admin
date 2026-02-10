import { DomEditor, SlateTransforms } from '@wangeditor-next/editor'
import { INSET_INFO_NEWS } from '../constants/icon-svg'
// @ts-ignore
export default class InfoMenu {
  constructor() {
    this.title = '插入组件' // 鼠标悬浮显示
    this.tag = 'button'
    this.showModal = true
    this.modalWidth = 300
    this.iconSvg = INSET_INFO_NEWS
  }

  getSelectedLinkElem(editor) {
    const node = DomEditor.getSelectedNodeByType(editor, 'link')
    if (node == null) return null
    return node
  }

  isActive(editor) {
    // 保持默认
    return false
  }

  getValue(editor) {
    // 保持默认
    return ''
  }

  isDisabled(editor) {
    // 保持默认
    return false
  }

  exec(editor, value) {
    // 菜单点击事件，这里将点击事件暴露出去
    if (this.isDisabled(editor)) return
    const linkElem = this.getSelectedLinkElem(editor)
    let useExec
    try {
      const linkPath = DomEditor.findPath(editor, linkElem)

      useExec = () => {
        const getParentNode = () => {
          //当前node的父节点
          DomEditor.getParentNode(editor, linkElem)
        }
        const clear = async () => {
          //当前清除当前node
          let _path
          await nextTick(() => {
            _path = DomEditor.findPath(editor, linkElem)
          })
          // console.log('before clear', _path)
          SlateTransforms.removeNodes(editor, {
            at: _path
          })
        }
        const getPath = () => {
          return linkPath
        }

        const setNode = (node) => {
          //设置node
          SlateTransforms.insertNodes(editor, node, {
            at: linkPath
          })
        }

        return {
          clear,
          getPath,
          getParentNode,
          setNode
        }
      }
    } catch (err) {
      useExec = undefined
    }
    editor.emit('InfoMenuClick', useExec)
  }
}
