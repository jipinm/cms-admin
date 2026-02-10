import dayjs from 'dayjs'
import menu from '@/json/menu'
import { useRouter } from 'vue-router'
import { ref } from 'vue'

export default function () {
  // 得到下载名称
  const downloadName = ref('')
  const router = useRouter()
  // debugger
  let routerKey = router.currentRoute.value.name
  let routerLabel = ''
  const tranverse = (menu) => {
    if (!menu) return
    menu.forEach((item) => {
      if (item.key == routerKey) {
        routerLabel = item.label
        return
      }
      tranverse(item.children)
    })
  }
  tranverse(menu)
  console.log('router now', downloadName)

  const getName = () => {
    const timestamp = dayjs(new Date()).valueOf()
    downloadName.value = `${routerLabel}_admin_${dayjs(new Date()).format('YYYYMMDD')}${timestamp.toString().slice(-6)}`
    return downloadName.value
  }
  return {getName}
}
