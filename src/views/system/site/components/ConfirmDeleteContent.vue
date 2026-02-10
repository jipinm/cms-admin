<template>
  <a-modal
    :ok-button-props="{
      disabled: inputText !== site.name,
      danger: true
    }"
    v-model:open="visible"
    title="确认删除"
    @ok="confirmDelete"
    @cancel="cancelDelete"
  >
    <a-typography-text type="danger" class="mt-2">确定删除此站点？删除后不可恢复</a-typography-text>
    <p></p>
    <a-typography-text type="danger" class="mt-2"
      >请输入站点名称“{{ site.name }}”以确认删除：</a-typography-text
    >
    <a-input class="mt-2" v-model:value="inputText" :placeholder="`请输入${site.name}`" />
  </a-modal>
</template>

<script setup>
  import { ref } from 'vue'
  import * as apis from '@/api/admin/site'

  const site = ref({})
  const visible = ref(false) // 控制模态框的显示
  const inputText = ref('')

  const emit = defineEmits(['refresh'])

  const confirmDelete = () => {
    if (inputText.value === site.value.name) {
      apis.deleteSite(site.value.id).then((res) => {
        visible.value = false
        emit('refresh')
      })
    }
  }

  const cancelDelete = () => {
    visible.value = false
  }

  const openDialog = (currentSite) => {
    visible.value = true
    site.value = currentSite
  }

  defineExpose({
    openDialog
  })
</script>

<style scoped>
  .ant-modal-content {
    padding: 20px;
    text-align: center;
  }

  .ant-input {
    margin-bottom: 10px;
    width: 80%;
  }

  .ant-btn {
    margin: 0 10px;
  }
</style>
