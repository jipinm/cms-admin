import { ref, shallowRef, watch, reactive } from 'vue'
export default function useDataSource(useLeftTypeProp) {
  const searchText = ref(null)
  const data = shallowRef([])
  const pageObj = reactive({
    current: 1,
    pageSize: 20
  })
  const isOver = ref(false)
  const isLoading = ref(false)
  const fields = useLeftTypeProp.fields
  const loadFn = useLeftTypeProp.loadFn
  const loadData = async (isReset) => {
    try {
      isLoading.value = true
      const result = await loadFn({
        searchText: searchText.value,
        size: pageObj.pageSize,
        current: pageObj.current
      })

      const items = result.data.items || []
      if (items.length < pageObj.pageSize) {
        isOver.value = true
      }
      const newData = items.map((d) => ({
          label: d[fields[0]],
          value: d[fields[1]],
          ...d
        }))
      if (isReset) {
        data.value = newData
      } else {
        data.value = [].concat(data.value, newData)
      }
      isLoading.value = false
    } catch (error) {
      isLoading.value = false
    }
  }

  watch(
    () => searchText.value?.trim(),
    () => {
      loadData(true)
    },
    {
      immediate: true
    }
  )

  const loadMore = () => {
    if (isLoading.value || isOver.value) {
      return
    }
    pageObj.current++
    loadData()
  }

  return {
    ...useLeftTypeProp,
    searchText,
    data,
    loadData,
    isOver,
    isLoading,
    loadMore,
    fields: ['label', 'value']
  }
}
