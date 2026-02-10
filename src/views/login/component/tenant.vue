<template>
  <div id="tenant" v-if="tenantSelectVisible">
    <a-dropdown trigger="click" placement="bottomRight" @command="handleCommand">
      <a-button shape="circle" style="line-height: 12px">
        <MenuOutlined />
      </a-button>
      <template #overlay>
        <a-menu @click="handleCommand">
          <a-menu-item v-for="item in tenantList" :key="item.id">
            <span>{{ item.name }}</span>
            <CheckCircleOutlined
              class="float-right mt-[4px] text-lime-500"
              v-if="item.id == tenant"
            />
            <span class="clear-both" />
          </a-menu-item>
        </a-menu>
      </template>
    </a-dropdown>
  </div>
</template>
<script setup name="tenant">
  import { MenuOutlined, CheckCircleOutlined } from '@ant-design/icons-vue'

  import 'driver.js/dist/driver.min.css'
  import Driver from 'driver.js'
  import { fetchList } from '@/api/admin/tenant'
  import { Local, Session } from '@/utils/storage'
  import { validateNull } from '@/utils/validate'
  import { defineEmits } from 'vue'

  import { getDefaultTenant } from '@/utils/tenant'

  const emit = defineEmits(['onChange'])
  // 是否开启注册
  const autoTenantEnable = ref(import.meta.env.VITE_AUTO_TENANT === 'true')

  const tenantSelectVisible = ref(!autoTenantEnable.value)

  /**
   * 租户列表的 Ref 对象。
   */
  const tenantList = ref([])

  /**
   * 当前租户的 Ref 对象。
   */
  var tenant = ref()

  /**
   * 当前租户的 Ref 对象。
   */
  var curTenant = getDefaultTenant(autoTenantEnable.value)

  /**
   * 获取租户列表的函数。
   * @returns Promise。
   */
  const getTenantList = () => {
    return fetchList().then((response) => {
      // 从后端接口获取租户列表
      tenantList.value = response.data || []
    })
  }

  /**
   * 自动匹配租户的函数。
   */

  const handleAutoTenant = () => {
    let domain = window.location.href // 获取当前页面所在的域名
    for (let i = 0, l = tenantList.value.length; i < l; i++) {
      const tenant = tenantList.value[i]
      // 遍历租户列表
      if (
        !validateNull(tenant.tenantDomain) &&
        domain.includes(tenant.tenantDomain)
        // &&
        // isMatchedHost()
      ) {
        tenantSelectVisible.value = false
        // // 如果当前租户已经选中不需要执行
        // if (Session.getTenant() == tenant.id) {
        //   return
        // }
        // 如果域名匹配当前租户，则自动填充租户信息
        curTenant = tenant
        handleSetTenant(tenant)
      } else {
        tenantSelectVisible.value = true
      }
    }
  }

  /**
   * 写入租户信息到本地存储的函数，方便 axios 每次请求获取 tab 范围内的租户ID。
   * @param command - 需要存储的租户ID。
   */
  const handleCommand = ({ key }) => {
    const obj = tenantList.value.find((val) => val.id == key)
    handleSetTenant(obj)
    window.location.reload()
  }

  const handleSetTenant = (val) => {
    Session.set('tenantId', val.id) // 写入到 Session 存储
    Session.set('tenantCode', val.code) // 写入到 Session 存储
  }
  /**
   * 引导新用户了解租户信息流程的函数。
   */
  const guide = () => {
    const steps = [
      {
        element: '#tenant',
        popover: {
          title: '请选择租户，点击此处',
          description: '请选择租户，只需要在第一次使用时进行选择。',
          position: 'left'
        }
      }
    ]
    const driver = new Driver({
      allowClose: false,
      doneBtnText: '结束',
      closeBtnText: '关闭',
      nextBtnText: '下一步',
      prevBtnText: '上一步'
    })
    driver.defineSteps(steps)
    if (!Local.get('tenant-guide')) {
      driver.start()
      Local.set('tenant-guide', true)
    }
  }

  /**
   * 初始化函数，包括获取租户列表、读取当前租户信息、自动匹配租户、以及引导新用户了解租户信息流程。
   */
  onMounted(async () => {
    await getTenantList() // 获取租户列表
    tenant.value = Session.getTenant() // 从本地存储读取当前租户信息

    if (!tenant.value) {
      if (autoTenantEnable.value) {
        handleAutoTenant() // 自动根据域名匹配租户信息
      }
      if (!Session.getTenant() && tenantList.value.length != 0) {
        const obj = tenantList.value.find((val) => val.id == curTenant.id)
        curTenant = obj ?? tenantList.value[0]
        handleSetTenant(curTenant)
        tenant.value = curTenant.id
      }
    } else {
      curTenant.id = tenant.value
      let tenantCode = Session.getTenantCode()
      if (tenantCode) {
        curTenant.code = tenantCode
      }
    }
    if (autoTenantEnable.value) {
      handleAutoTenant() // 自动根据域名匹配租户信息
    } else {
      nextTick(() => {
        guide()
      })
    }
    const obj = tenantList.value.find((val) => val.id == curTenant.id)
    if (obj) {
      emit('onChange', obj)
    }
  })
</script>
