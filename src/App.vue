<template>
  <a-config-provider :locale="getGlobalI18n.locale === 'en' ? enUS : zhCN" :theme="theme">
    <div id="subapp-container">
      <template v-if="isInLayout">
        <Layout>
          <!--          <div id="qiankun-icar" class="icar-container"></div>-->
        </Layout>
      </template>
      <template v-else>
        <router-view></router-view>
      </template>
    </div>
  </a-config-provider>
</template>

<script setup name="App">
  import { watch, onMounted, nextTick, ref, computed, shallowRef } from 'vue'
  import { useRoute } from 'vue-router'
  import Layout from '@/layout/index.vue'
  import { run } from '@/qiankun'
  import { useThemeConfig } from '@/stores/themeConfig'
  import 'dayjs/locale/zh-cn'
  import 'dayjs/locale/en'
  import { useI18n } from 'vue-i18n'
  import { storeToRefs } from 'pinia'
  import zhCN from 'ant-design-vue/es/locale/zh_CN'
  import enUS from 'ant-design-vue/es/locale/en_US'

  const route = useRoute()
  const { messages, locale } = useI18n()
  const storesThemeConfig = useThemeConfig()
  const { themeConfig } = storeToRefs(storesThemeConfig)

  const theme = shallowRef({
    token: {
      colorPrimary: '#176bf8',
      fontFamily: 'MiSans-Regular'
      // colorPrimary: '#081225',
      // colorPrimaryBg: '#eeeeee'
    },
    components: {
      Input: {
        borderRadius: '2px'
      },
      Button: {
        borderRadius: '2px'
      },
      Select: {
        borderRadius: '2px'
      },
      DatePicker: {
        borderRadius: '2px'
      },
      Alert: {
        borderRadius: '0px'
      },
      Menu: {
        borderRadius: 2,
        // 子菜单弹出框圆角
        dropdownRadius: 2
      }
    }
  })

  const isInLayout = computed(() => {
    return route.matched.some((v) => v.name === 'layout')
  })

  // 获取全局 i18n
  const getGlobalI18n = computed(() => {
    return messages.value[themeConfig.value.globalI18n]
    // return themeConfig.value.globalI18n
  })
</script>

<style lang="less">
  .icar-container:nth-of-type(2) {
    display: none;
  }
  #qiankun-icar {
    height: 100%;
    > div {
      height: 100%;
    }

    #sidebar,
    #header,
    #subnav {
      display: none;
    }

    #main {
      margin-left: 0 !important;
    }
    #layout #container {
      margin: 0;
    }
  }
</style>
