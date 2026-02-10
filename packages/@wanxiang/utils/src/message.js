/*
 * @Date: 2024-07-12 15:20
 * @LastEditTime: 2024-07-12 15:20
 * @FilePath: /wanxiang/packages/utils/src/message.js
 * @Description:
 */
/*
 * @Date: 2024-03-21 20:29
 * @LastEditTime: 2024-04-17 16:00
 * @FilePath: /core-ui-ele/src/hooks/message.js
 * @Description:
 */

let ElMessage
let ElMessageBox
export function useMessage(component) {
  ElMessage = component || ElMessage
  class MessageClass {
    // 普通提示
    info(title) {
      ElMessage.info(title)
    }

    // 警告提示
    warning(title) {
      ElMessage.warning(title)
    }

    // 成功提示
    success(title) {
      ElMessage.success(title)
    }

    // 错误提示
    error(title) {
      ElMessage.error(title)
    }
  }
  return new MessageClass()
}
export function useMessageBox(component) {
  ElMessageBox = component || ElMessageBox
  class MessageBoxClass {
    // 普通提示
    info(msg) {
      ElMessageBox.alert(msg, '系统提示')
    }

    // 警告提示
    warning(msg) {
      ElMessageBox.alert(msg, '系统提示', {
        type: 'warning',
      })
    }

    // 成功提示
    success(msg) {
      ElMessageBox.alert(msg, '系统提示', {
        type: 'success',
      })
    }

    // 错误提示
    error(msg) {
      ElMessageBox.alert(msg, '系统提示', {
        type: 'error',
      })
    }

    // 确认窗体
    confirm(msg) {
      return ElMessageBox.confirm(msg, '系统提示', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'warning',
      })
    }
    // 提交内容
    prompt(msg) {
      return ElMessageBox.prompt(msg, '系统提示', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'warning',
      })
    }
  }
  return new MessageBoxClass()
}
