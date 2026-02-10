<template>
  <a-spin :spinning="loading">
    <h3 style="padding-top: 10px" v-if="title">{{ title }}</h3>
    <a-row v-bind="rowProps">
      <a-col class="field" v-for="(item, index) in list" :key="index" v-bind="{ ...col, ...item }">
        <label class="lable" :style="style">{{ item.label }}{{ props.colon ? ':' : '' }}</label>
        <slot :field="item.value" :path="item.path" :data="data">{{ item.value }}</slot>
      </a-col>
    </a-row>
  </a-spin>
</template>
<script setup>
  import { get } from 'lodash'
  const props = defineProps({
    layout: {
      type: String,
      default: 'vertical' // vertical horizontal
    },
    title: {
      type: String
    },
    colon: {
      type: Boolean,
      default: false
    },
    cols: {
      type: Number,
      default: 3
    },
    labelWidth: {
      type: [String, Number],
      default: 150
    },
    colProps: {
      type: Object,
      default: () => ({})
    },
    rowProps: {
      type: Object,
      default: () => ({})
    },
    keyMap: {
      type: Array,
      default: () => []
    },
    info: {
      type: [Function, Object],
      default: () => ({})
    }
  })

  const loading = ref(false)
  const data = ref(typeof props.info === 'function' ? undefined : props.info)
  const col = computed(() => {
    return {
      span: 24 / props.cols,
      ...props.colProps
    }
  })
  const rowProps = computed(() => {
    const newProps = { ...props.rowProps }
    if (props.layout) {
      newProps.class = props.layout
    }
    return newProps
  })

  const style = computed(() => {
    if (props.layout === 'vertical') {
      return {}
    }
    return {
      width: typeof props.labelWidth === 'number' ? props.labelWidth + 'px' : props.labelWidth
    }
  })
  const list = computed(() => {
    if (!data.value) return []
    const result = props.keyMap.map((item) => {
      const newItem = { ...item }
      if (typeof item.class === 'function') {
        newItem.class = item.class(data.value)
      }
      newItem.value = get(data.value, item.path)
      if (typeof item.isShow === 'function') {
        newItem.isShow = item.isShow(item.value, data.value)
      } else {
        newItem.isShow = item.isShow ?? true
      }
      if (props.layout === 'horizontal') {
        newItem.style = {
          paddingLeft:
            typeof props.labelWidth === 'number' ? props.labelWidth + 'px' : props.labelWidth
        }
      }
      return newItem
    })
    return result.filter((item) => item.isShow)
  })

  function getData(request) {
    loading.value = true
    return request()
      .then(({ code, data: d }) => {
        if (code == 0) {
          data.value = d
        }
      })
      .finally(() => {
        loading.value = false
      })
  }
  watch(
    () => props.info,
    (val) => {
      if (typeof val === 'function') {
        getData(val)
      } else {
        data.value = val
      }
    }
  )
  onMounted(function () {
    if (typeof props.info === 'function') {
      getData(props.info)
    }
  })
</script>
<style scoped lang="less">
  h3 {
    font-size: 20px;
  }
  .field {
    margin-bottom: 12px;
    min-height: 22px;
    line-height: 22px;
    color: rgba(8, 18, 37, 0.88);
  }
  .lable {
    color: rgba(8, 18, 37, 0.65);
    font-size: 14px;
  }
  .horizontal {
    .lable {
      position: absolute;
      left: 0;
      top: 0;
      text-align: right;
      padding-right: 0.6em;
    }
  }
  .vertical {
    .lable {
      display: block;
      margin-bottom: 4px;
    }
  }
</style>
