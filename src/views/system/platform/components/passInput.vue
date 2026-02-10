<template>

<div  style="display: flex; justify-content: flex-start;align-items: center;">
   <div style="width: 102px;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;">{{ val }}</div>
    <div style="margin-left: 6px;">
      <EyeInvisibleOutlined v-if="isShow" @click="toShow"></EyeInvisibleOutlined>
      <EyeTwoTone v-else @click="toHide"></EyeTwoTone>
    </div>
  </div>
  <!-- <a-input-password :value="pass"  style="border: none;"  @change="changePass"  /> -->
  <!-- <a-input :value="val" :bordered="false" readonly>
    <template #suffix>
      <EyeTwoTone v-if="isShow" @click="toShow"></EyeTwoTone>
      <EyeInvisibleOutlined v-else @click="toHide"></EyeInvisibleOutlined>
    </template>
  </a-input> -->
</template>
<script setup>
  import { EyeTwoTone, EyeInvisibleOutlined } from '@ant-design/icons-vue'
  const props = defineProps({
    val: {
      type: String,
      default: ''
    },
    id: {
      type: String,
      default: ''
    }
  })
  const recordVal = props.val // 记录一下
  const emits = defineEmits([])
  const isShow = ref(true)
  const toShow = () => {
    isShow.value = false
 
    emits('change1')
  }
  const toHide = () => {
    isShow.value = true
    emits('change2', recordVal)
  }
</script>
<style lang="less" scoped>
::v-deep .mask-phone{
  display: inline-block;
  width: 200px !important;
}
</style>
