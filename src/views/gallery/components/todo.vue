<template>
  <a-card title="统一待办" class="mb-[15px]">
    <a-empty description="敬请期待" />
    <template #extra>
      <a-button type="link" @click="handleMore">更多</a-button>
    </template></a-card
  >
</template>
<script setup name="galleryTodo">
  import { message } from 'ant-design-vue'

  const router = useRouter()
  const handleMore = () => {
    message.warning('敬请期待')
    // router.push('/')
  }
</script>

<style scoped></style>
