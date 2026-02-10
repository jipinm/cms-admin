<template>
  <a-card class="mb-[10px]">
    <div class="flex items-center">
      <a-avatar :size="56" :src="userData?.avatar" class="my-avatar">
        {{ (userData?.name ?? '').slice(-1) }}
      </a-avatar>
      <div class="content">
        <h2 class="text-lg font-bold user-name">{{ currentTimeInfo }}，{{ userData?.name }}</h2>
        <div class="user-dept">
          {{ userData?.postName }} &nbsp;&nbsp;|&nbsp;&nbsp;
          <span :title="userData?.postList?.map((val) => val.postName).join(' - ')">
            {{ userData?.postList?.map((val) => val.postName).join(' - ') }}
          </span>
        </div>
      </div>
    </div>
  </a-card>
</template>
<script>
  export default {
    title: '当前用户',
    icon: 'User',
    description: '获取当前用户信息展示'
  }
</script>
<script setup name="galleryInfo">
  import { useUserInfo } from '@/stores/userInfo'
  import { formatAxis } from '@/utils/formatTime'
  import { getOldObj } from '@/api/gallery/gallery'

  const { proxy } = getCurrentInstance()
  const userData = ref({
    postName: '',
    name: useUserInfo().userInfos.userName,
    username: '',
    userId: '',
    avatar: '',
    deptName: ''
  })
  const loading = ref(false)
  const currentTimeInfo = formatAxis(new Date())
  onMounted(() => {
    const data = useUserInfo().userInfos
    initUserInfo(data.user.userId)
  })

  /**
   * 根据用户 ID 初始化用户信息。
   * @param {any} userId - 要查询的用户 ID。
   * @returns {Promise<void>} - 初始化用户信息的 Promise 实例。
   */
  const initUserInfo = async (userId) => {
    try {
      loading.value = true // 显示加载状态

      const { data } = await getOldObj(userId) // 执行查询操作
      userData.value = data ?? {} // 将查询到的数据保存到 userData 变量中
      userData.value.postName = data?.roleList?.map((item) => item.roleName).join(',') || ''
      // 文件上传增加后端前缀
      userData.value.avatar = data?.avatar?.includes('http')
        ? data?.avatar
        : proxy.baseURL + data?.avatar
    } finally {
      loading.value = false // 结束加载状态
    }
  }
</script>

<style scoped>
  .flex {
    display: flex;
  }
  .my-avatar {
    font-weight: bold;
    margin-right: 20px;
  }
  .user-name {
    color: #3d3d3d;
  }
  .user-dept {
    margin-top: 6px;
    color: #86909c;
  }

  .ant-card {
    background: linear-gradient(180deg, rgba(23, 107, 248, 0.2) -60%, rgba(255, 255, 255, 0) 100%),
      #ffffff;
  }
  :deep(.ant-card-body) {
    height: 152px;
    display: flex;
    align-items: center;
  }
</style>
