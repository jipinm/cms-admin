let storesUserInfo

export const initPermission = (data) => {
  storesUserInfo = data
}

export const getPermission = () => {
  return storesUserInfo && storesUserInfo.permission
}

export const checkPermission = (permissionCodes = '', isAllMatch) => {
  permissionCodes = Array.isArray(permissionCodes) ? permissionCodes : [permissionCodes]
  return permissionCodes[isAllMatch ? 'every' : 'some']((permissionCode) => {
    return typeof permissionCode === 'boolean'
      ? permissionCode
      : storesUserInfo.permissions.includes(permissionCode)
  })
}

export const permissionAssert = (permissionCode) => {
  if (!checkPermission(permissionCode)) {
    const err = `Access without permission: ${permissionCode}`
    throw new Error(err)
  }
}
