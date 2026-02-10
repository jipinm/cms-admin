import { checkPermission as _checkPermission } from '../utils/permission'

const checkPermission = (el, binding) => {
  const hasPermission = _checkPermission(binding.value)
  if (!hasPermission) {
    el.style.display = 'none'
  } else {
    el.style.display = ''
  }
}

export default {
  name: 'permission',
  mounted: checkPermission,
  update: checkPermission
}
