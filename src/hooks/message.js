/*
 * @Date: 2024-03-21 20:29
 * @LastEditTime: 2024-04-17 16:00
 * @FilePath: /core-ui-ele/src/hooks/message.js
 * @Description:
 */
import { message, Modal } from 'ant-design-vue'
import { ExclamationCircleOutlined } from '@ant-design/icons-vue'
import { createVNode } from 'vue'

const [messageApi, contextHolder] = message.useMessage()
export function useMessage() {
  //   class MessageClass {
  //     // 普通提示
  //     info(title) {
  //       message.info(title)
  //     }

  //     // 警告提示
  //     warning(title) {
  //       message.warning(title)
  //     }

  //     // 成功提示
  //     success(title) {
  //       // console.log("走了吗",title); debugger;

  //       message.success(title)
  //     }

  //     // 错误提示
  //     error(title) {
  //       message.error(title)
  //     }
  //   }
  //   return new MessageClass()
  return message
}
export function useMessageBox() {
  class MessageBoxClass {
    // 普通提示
    info(msg) {
      Modal.info({
        title: '系统提示',
        content: msg
      })
    }

    // 警告提示
    warning(msg) {
      Modal.warning({
        title: '系统提示',
        content: msg
      })
    }

    // 成功提示
    success(msg) {
      Modal.success({
        title: '系统提示',
        content: msg
      })
    }

    // 错误提示
    error(msg) {
      Modal.error({
        title: '系统提示',
        content: msg
      })
    }

    // 确认窗体
    confirm(msg) {
      return new Promise((resolve, reject) => {
        Modal.confirm({
          title: '系统提示',
          icon: createVNode(ExclamationCircleOutlined),
          content: msg,
          okText: '确认',
          cancelText: '取消',
          onOk: () => {
            resolve(true)
          },
          onCancel: () => {
            reject(false)
          }
        })
      })
    }
    // 提交内容
    prompt(msg) {
      return Modal.confirm({
        title: '系统提示',
        icon: createVNode(ExclamationCircleOutlined),
        content: msg,
        okText: '确认',
        cancelText: '取消'
      })
    }
  }
  return new MessageBoxClass()
}
