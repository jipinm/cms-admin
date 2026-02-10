<template>
  <div>
    <button @click="testUpdateToken" style="position: fixed; top: 10px; right: 10px; z-index: 9999"
      >测试更新Token</button
    >
  </div>
</template>
<script setup name="check-token">
import {onMounted, onUnmounted, ref} from 'vue'
import {checkToken} from '@/api/login'
import {Session} from '@/utils/storage'
import {updateToken} from '@/qiankun'
import {useUserInfo} from '@/stores/userInfo'

const refreshLock = ref(false)
  const refreshTime = ref()

  // 更新qiankun全局状态
  const updateQiankunState = () => {
    const token = Session.get('token')
    const refresh_token = Session.get('refresh_token')
    updateToken(token, refresh_token)
  }

  // 测试更新token的方法
  const testUpdateToken = () => {
    useUserInfo().refreshToken()
    updateQiankunState()
  }

  const refreshToken = () => {
    if (document.visibilityState === 'visible') {
      refreshTime.value = setInterval(async () => {
        const result = await checkToken(refreshTime, refreshLock)
        if (result) {
          // token刷新成功后，更新qiankun全局状态
          updateQiankunState()
        }
      }, 60000)
    } else {
      clearInterval(refreshTime.value)
    }
  }
  onMounted(() => {
    refreshToken()
    document.addEventListener('visibilitychange', refreshToken, false)
  })
  onUnmounted(() => {
    clearInterval(refreshTime.value)
    document.removeEventListener('visibilitychange', refreshToken, false)
  })
</script>
