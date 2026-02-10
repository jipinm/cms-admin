<template>
  <a-modal
    :open="open"
    @update:open="handleOpen"
    v-bind="innerModalProps"
    @ok="handleOk"
    @cancel="handleCancel"
  >
    <div class="modal-form-scroll-wrapper">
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
  </a-modal>
</template>

<script setup name="FormWithModal">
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
    modalProps: {
      type: Object,
      default: () => ({})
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
  const innerModalProps = computed(() => {
    const newProps = {
      width: 600,
      ...props.modalProps,
      closable: !loading.value
    }
    if (props.title) {
      newProps.title = props.title
    }
    if (props.width) {
      newProps.width = props.width
    }
    if (newProps.cancelButtonProps) {
      newProps.cancelButtonProps.disabled = loading.value
        ? true
        : newProps.cancelButtonProps.disabled
    } else {
      newProps.cancelButtonProps = { disabled: loading.value }
    }
    if (newProps.okButtonProps) {
      newProps.okButtonProps.loading = loading.value ? true : newProps.okButtonProps.loading
    } else {
      newProps.okButtonProps = { loading: loading.value }
    }
    return newProps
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

  function handleCancel() {
    emit('update:open', false)
    emit('cancel', function () {
      loading.value = false
    })
  }

  function handleOpen(val) {
    emit('update:open', val)
  }
</script>

<style>
  .modal-form-scroll-wrapper {
    max-height: 75vh;
    overflow-y: auto;
    padding-right: 12px;
  }
</style>
