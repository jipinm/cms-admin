<template>
  <div>Hello Everyone</div>
  <!-- <div class="flex mx-[-8px] w-full min-w-[580px]">
    <div class="flex-[1_1_auto] px-[8px]">
      <Info v-if="isSwitch" />
      <KeyIndicators v-if="checkUserPermission('VIEW_KEYINDICATORS')" />
      <App />
      <Todo />
    </div>
    <div class="flex-[0_0_436px] pl-[2px]">
      <Info v-if="!isSwitch" />
      <Other />
    </div>
  </div> -->
</template>
<script setup name="gallery">
  import { useUserInfo } from '@/stores/userInfo'
  import { checkUserPermission } from '@/utils/permisson'
  import KeyIndicators from './components/keyIndicators'
  import App from './components/app'
  import Todo from './components/todo'
  import Info from './components/info'
  import Other from './components/other'

  const isSwitch = ref(window.innerWidth <= 1250)

  function handleResize() {
    isSwitch.value = window.innerWidth <= 1250
  }
  onMounted(function () {
    window.addEventListener('resize', handleResize, false)
  })

  onUnmounted(function () {
    window.removeEventListener('resize', handleResize, false)
  })
</script>

<style scoped>
  :deep(.ant-card-head) {
    border-bottom: none;
    min-height: 45px;
  }
  :deep(.ant-btn-link) {
    color: #86909c;
  }

  @media only screen and (max-width: 1250px) {
    .flex {
      flex-wrap: wrap;
    }
    .flex-\[1_1_auto\] {
      flex: 1 1 100%;
    }
    .flex-\[0_0_436px\] {
      flex: 1 1 100%;
    }
  }
</style>
