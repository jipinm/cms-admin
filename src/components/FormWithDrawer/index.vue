<template>
  <a-drawer
    :open="open"
    @update:open="handleOpen"
    v-bind="innerDrawerProps"
    @close="handleClose"
  >
    <div class="drawer-form-scroll-wrapper">
      <a-form
        ref="formRef"
        :model="props.model"
        :disabled="loading"
        :rules="innerValidateAtfirst ? props.rules : undefined"
        v-bind="innerFormProps"
      >
        <slot />
      </a-form>
    </div>
    <template #footer>
      <a-space>
        <a-button
          v-bind="innerCancelButtonProps"
          @click="handleClose"
        >
          {{ cancelText || '取消' }}
        </a-button>
        <a-button
          type="primary"
          v-bind="innerOkButtonProps"
          @click="handleOk"
        >
          {{ okText || '确定' }}
        </a-button>
      </a-space>
    </template>
  </a-drawer>
</template>

<script setup name="FormWithDrawer">
  const emit = defineEmits(['ok', 'update:open'])
  const props = defineProps({
    open: {
      type: Boolean,
      default: false
    },
    title: {
      type: String
    },
    width: {
      type: [String, Number],
      default: 600
    },
    validateAtfirst: {
      type: Boolean,
      default: true
    },
    model: {
      type: Object,
      default: () => ({})
    },
    rules: {
      type: Object,
      default: () => ({})
    },
    formProps: {
      type: Object,
      default: () => ({})
    },
    drawerProps: {
      type: Object,
      default: () => ({})
    },
    okText: {
      type: String,
      default: () => ''
    },
    cancelText: {
      type: String,
      default: () => ''
    }
  })
  const formRef = ref()
  const loading = ref(false)
  const innerValidateAtfirst = ref(props.validateAtfirst)

  const innerFormProps = computed(() => {
    return {
      labelCol: { style: { width: '120px' } },
      layout: 'vertical',
      ...props.formProps
    }
  })

  const innerDrawerProps = computed(() => {
    const newProps = {
      width: 600,
      ...props.drawerProps
    }
    if (props.title) {
      newProps.title = props.title
    }
    if (props.width) {
      newProps.width = props.width
    }
    return newProps
  })

  const innerOkButtonProps = computed(() => {
    return {
      loading: loading.value,
      ...props.drawerProps?.okButtonProps
    }
  })

  const innerCancelButtonProps = computed(() => {
    return {
      disabled: loading.value,
      ...props.drawerProps?.cancelButtonProps
    }
  })

  watch(
    () => props.open,
    function (val) {
      if (!val) {
        if (!props.validateAtfirst && innerValidateAtfirst.value) {
          innerValidateAtfirst.value = false
        }
        if (formRef.value) {
          nextTick(() => {
            formRef.value.resetFields()
          })
        }
      }
    }
  )

  function handleOk() {
    if (!innerValidateAtfirst.value) {
      innerValidateAtfirst.value = true
    }
    nextTick(() => {
      formRef.value
        .validate()
        .then(() => {
          loading.value = true
          emit('ok', function () {
            loading.value = false
          })
        })
        .catch((error) => {
          console.log('error', error)
        })
    })
  }

  function handleClose() {
    emit('update:open', false)
  }

  function handleOpen(val) {
    emit('update:open', val)
  }
</script>

<style>
  .drawer-form-scroll-wrapper {
    max-height: calc(100vh - 200px);
    overflow-y: auto;
    padding-right: 12px;
  }
</style>
