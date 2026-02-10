import { dict } from '@/stores/dict'
import { getDicts } from '@/api/admin/dict'
import { ref, toRefs } from 'vue'

/**
 * 获取字典数据
 */
export function useDict(...args) {
  const res = ref({})
  return (() => {
    args.forEach((dictType) => {
      // @ts-ignore
      res.value[dictType] = []
      const dicts = dict().getDict(dictType)
      if (dicts) {
        // @ts-ignore
        res.value[dictType] = dicts
      } else {
        getDicts({ code: dictType })
          .then((resp) => {
            // @ts-ignore
            res.value[dictType] = resp.data.map((p) => ({
              label: p.name,
              value: p.code
              // elTagType: p.listClass,
              // elTagClass: p.cssClass
            }))
            // @ts-ignore
            dict().setDict(dictType, res.value[dictType])
          })
          .catch(() => {
            console.log('字典获取失败')
          })
      }
      console.log('res.value', res.value)
    })
    return toRefs(res.value)
  })()
}
