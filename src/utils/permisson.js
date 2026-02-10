/*
 * 按钮权限指令
 */
export const permission = (app, router) => {
  app.directive('permission', {
    mounted(el, binding) {
      // 获取权限值
      const flag = binding.value
      // 如果undefined则不执行
      if (flag === undefined) return
      // 检查用户是否拥有该权限
      const hasPermission = checkUserPermission(flag)

      if (!hasPermission) {
        // 如果用户没有权限
        el.parentNode.removeChild(el)
      }
    }
  })
}

export function checkUserPermission(flag) {
  // 获取按钮权限列表
  if (!sessionStorage.getItem('userInfos')) return false
  const userInfo = JSON.parse(sessionStorage.getItem('userInfos'))
  const permissions = userInfo.authBtnList
  if(userInfo.userName === 'admin') {
    return true
  }
  if (typeof flag === 'string') {
    return permissions.includes(flag)
  } else if (typeof flag === 'object') {
    // 加入多权限判断
    return flag.some((item) => {
      return permissions.includes(item)
    })
  }
}
