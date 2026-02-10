<template>
  <span v-if="props.noStyle" @click="handle_delete"><slot /></span>
  <a-button
    v-else
    v-bind="$attrs"
    :class="['button-with-imageviewer', $attrs.class ?? '']"
    @click="handle_delete"
  >
    <slot />
  </a-button>
</template>
<script setup>
  import request from '@/utils/request'
  import { useMessage, useMessageBox } from '@/hooks/message'

  const emit = defineEmits(['success', 'fail'])
  const props = defineProps({
    // 后端接口，url或者接口函数
    url: {
      type: [String, Function],
      require: true
    },
    noStyle: {
      type: Boolean,
      require: false
    },
    // 接口的额外参数
    params: {
      type: Object
    },
    method: {
      type: String,
      default: 'get'
    },
    // 删除前的确认提示
    tip: {
      type: String
      // default: '此操作将永久删除'
    },
    // 删除成功后的提示
    successTip: {
      type: String
      // default: '删除成功'
    }
  })
  // 接口请求，支持url或接口函数
  function _req() {
    if (typeof props.url === 'function') {
      return props.url(props.params)
    } else {
      return request({
        url: props.url,
        method: props.method,
        params: props.method == 'get' ? props.params : undefined,
        data: props.method != 'get' ? props.params : undefined
      })
    }
  }
  // 删除时的交互
  async function handle_delete() {
    try {
      await useMessageBox().confirm(props.tip || '此操作将永久删除')
    } catch {
      return
    }
    try {
      const res = await _req()
      emit('success', res)
      useMessage().success(props.successTip || '删除成功')
    } catch (err) {
      // useMessage().error(err.msg ?? err.message ?? '请联系管理员')
      emit('fail', err)
    }
  }
  defineOptions({
    inheritAttrs: false
  })
</script>
