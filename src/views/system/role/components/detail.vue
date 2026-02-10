<template>
  <a-modal v-bind="$attrs" @cancel="handleOpen(false)" :title="state.info.roleName">
    <Info title="角色详情" :info="state.info" :keyMap="keyMap" :cols="2">
    </Info>
    <template #footer>
      <a-button @click="handleOpen(false)">关闭</a-button>
    </template>
  </a-modal>
</template>

<script setup name="RoleDetail">
  import Info from '@/components/Info'
  import { formatDateByDayjs } from '@/utils/formatTime'
  import { getObj, userByRole } from '@/api/system/role'

  const emit = defineEmits(['update:open'])

  const attrs = useAttrs()
  const props = defineProps({
    id: {
      type: [String, Number],
      Required: true
    },
    channel: {
      type: [String, Number],
      Required: true
    }
  })
  const keyMap = [
    {
      label: '角色名称',
      path: 'name'
    },
    {
      label: '角色标识',
      path: 'code'
    },
    {
      label: '角色描述',
      path: 'description',
      span: 24
    },
    {
      label: '创建人',
      path: 'createBy'
    },
    {
      label: '创建时间',
      path: 'createTime'
    },
    {
      label: '上次修改人',
      path: 'updateBy'
    },
    {
      label: '上次修改时间',
      path: 'updateTime'
    }
  ]
  const state = reactive({
    info: {}
  })

  const cache = {
    id: undefined,
    loaded: false
  }
  watch(
    () => attrs.open,
    (val) => {
      if (val && (!cache.loaded || cache.id !== props.id)) {
        getObj(props.id).then((res) => {
          state.info = {
            ...(res.data ?? {}),
            createTime: formatDateByDayjs(res.data.createTime),
            updateTime: formatDateByDayjs(res.data.updateTime)
          }
          // cache.loaded = true
          cache.id = props.id
        })
        // opts.value.query()
        nextTick(() => {
          tableRef.value?.getData?.()
        })
      }
    }
  )
  const handleOpen = (val) => {
    emit('update:open', val)
  }
  function getData(params) {
    return userByRole({
      ...params,
      roleId: props.id,
      roleChannel: props.channel
    })
  }
</script>

<style>
.ant-card-bordered{
  border: none !important;
}
</style>
