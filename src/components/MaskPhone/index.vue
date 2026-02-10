<template>
  <span class="mask-phone">
    {{ isShow ? fullPhone : maskPhone }}
    <span class="icon" @click="isShow = !isShow">
      <EyeOutlined v-show="isShow" />
      <EyeInvisibleOutlined v-show="!isShow" />
    </span>
  </span>
</template>
<script setup name="MaskPhone">
  import { EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons-vue'

  import { maskText } from '@/utils/other'

  const props = defineProps({
    phone: {
      type: String,
      default: ''
    },
    start: {
      type: Number,
      default: 3
    },
    end: {
      type: Number,
      default: 7
    },
    getPhone: {
      type: Function
    }
  })

  const isShow = ref(false)
  const maskPhone = ref('')
  const fullPhone = ref('')
  watch(
    () => props.getPhone,
    () => {
      if (typeof props.getPhone !== 'function') {
        if (props.phone?.includes('@')) {
          const parts = props.phone.split('@')
          const maskParts = parts[0]
          const remainParts = parts[1]
          maskPhone.value = maskText(maskParts, props.start, props.end) + '@' + remainParts
        } else {
          maskPhone.value = maskText(props.phone, props.start, props.end)
        }
        fullPhone.value = props.phone
      } else {
        maskPhone.value = props.phone
      }
    },
    {
      immediate: true
    }
  )
  watch(isShow, (show) => {
    if (typeof props.getPhone === 'function' && show) {
      props.getPhone().then((phone) => {
        fullPhone.value = phone
      })
    }
  })
</script>
<style lang="less" scoped>
  .mask-phone {
    .icon {
      cursor: pointer;
      padding: 0 3px;
    }
  }
</style>
