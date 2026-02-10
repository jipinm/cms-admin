<template>
  <div class="star-wish-login">
    <div v-if="!isLoggedIn" class="login-container">
      <a-card title="心愿单管理" class="login-card">
        <a-form :model="loginForm" :rules="loginRules" layout="vertical" @finish="handleLogin">
          <a-form-item hidden label="用户名" name="username">
            <a-input v-model:value="loginForm.username" placeholder="请输入用户名" size="large" />
          </a-form-item>

          <a-form-item hidden label="密码" name="password">
            <a-input-password
              v-model:value="loginForm.password"
              placeholder="请输入密码"
              size="large"
            />
          </a-form-item>

          <a-form-item label="站点编码" name="currentsite">
            <a-input v-model:value="loginForm.currentsite" placeholder="站点编码" size="large" />
          </a-form-item>
          <a-form-item label="请输入验证码" name="code">
            <div class="captcha-container">
              <a-input
                v-model:value="loginForm.code"
                placeholder="请输入验证码"
                size="large"
                class="captcha-input"
              />
              <img
                v-if="captchaImage"
                :src="captchaImage"
                @click="getCaptchaImage"
                class="captcha-image"
                alt="请输入验证码"
              />
              <a-button v-else @click="getCaptchaImage" size="small"> 获取验证码 </a-button>
            </div>
          </a-form-item>

          <a-form-item>
            <a-button type="primary" html-type="submit" :loading="loading" size="large" block>
              查询
            </a-button>
          </a-form-item>
        </a-form>
      </a-card>
    </div>

    <div v-else class="star-wish-content">
      <SearchComp
        v-model="searchForm"
        :column="searchFields"
        :btnList="btnList"
        :loading="tableLoading"
        @query="opts.query"
        @resetQuery="opts.resetQuery"
      ></SearchComp>
      <DynamicTable
        ref="tableRef"
        disableSelect
        :column="tableColumns"
        :searchForm="searchForm"
        :dataSet="tableData"
        :pageObj="pageObj"
        :loading="tableLoading"
        :headerOps="headerOps"
        @pageChange="opts.pageChange"
      />
    </div>
  </div>
</template>

<script setup name="starWish">
  import { onMounted, reactive, h, ref, nextTick } from 'vue'
  import useTable from '@/components/MainView/utils/useTableBasic'
  import SearchComp from '@/components/CheryTable/components/chery-search.vue'
  import DateRange from '@/components/DateRange'
  import { DynamicTable } from '@wanxiang/ant-design-vue'
  import {
    getWishList,
    exportWishList,
    getCaptchaImage as apiGetCaptchaImage,
    login as apiLogin
  } from '@/api/star-wish'
  import { Button, Tooltip } from 'ant-design-vue'
  import { useMessage } from '@/hooks/message'
  import { ExportOutlined, RetweetOutlined } from '@ant-design/icons-vue'
  import dayjs from 'dayjs'

  const message = useMessage()

  // 登录状态管理
  const isLoggedIn = ref(false)
  const loading = ref(false)
  const captchaImage = ref('')

  // 登录表单数据
  const loginForm = reactive({
    // <i18n-ignore>
    username: '心愿单查看员',
    // </i18n-ignore>
    password: 'chery@123',
    code: '',
    uuid: '',
    currentsite: '592172026486853',
    env: 'prod'
  })

  // 登录表单规则
  const loginRules = {
    username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
    password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
    code: [{ required: true, message: '请输入验证码', trigger: 'blur' }]
  }

  // 处理环境切换
  const handleEnvChange = (newEnv) => {
    // 更新本地存储的环境变量
    localStorage.setItem('wish_env', newEnv)
    // 刷新验证码
    getCaptchaImage()
  }

  // 获取图形验证码
  const getCaptchaImage = async () => {
    try {
      const response = await apiGetCaptchaImage()
      if (response && response.code === 200) {
        captchaImage.value = `data:image/jpeg;base64,${response.data.img}`
        loginForm.uuid = response.data.uuid
      } else {
        message.error(response?.msg || '获取验证码失败')
      }
    } catch (error) {
      message.error(error?.msg || error?.message || '获取验证码失败')
    }
  }

  // 处理登录
  const handleLogin = async () => {
    loading.value = true
    try {
      const response = await apiLogin({
        username: loginForm.username,
        password: loginForm.password,
        code: loginForm.code,
        uuid: loginForm.uuid,
        currentsite: loginForm.currentsite
      })

      if (response && response.code === 200 && response.data) {
        // 登录成功，保存token到localStorage
        const token = response.data
        localStorage.setItem('wish_access_token', token)
        localStorage.setItem('wish_authorization', `Bearer ${token}`)
        localStorage.setItem('wish_site_id', loginForm.currentsite)
        localStorage.setItem('wish_env', loginForm.env)

        isLoggedIn.value = true
        // message.success('登录成功')
        // 初始化表格
        opts.value.query?.()
      } else {
        message.error(response?.msg || '登录失败')
        await getCaptchaImage() // 刷新验证码
      }
    } catch (error) {
      message.error(
        error?.data?.msg || error?.msg || error?.message || '登录失败，请检查用户名、密码和验证码'
      )
      await getCaptchaImage() // 刷新验证码
    } finally {
      loading.value = false
    }
  }

  // 表格相关配置
  const btnList = reactive({
    list: true
  })

  const {
    searchForm,
    dataSet: tableData,
    tableRef,
    modalState,
    addQueryForm,
    addRef,
    opts,
    tableLoading,
    pageObj
  } = useTable({
    fetchlist: async (params) => {
      const response = await getWishList(params)
      // 转换返回数据格式：期望 code == 0 和 items
      if (response.code === 200 || response.code === 0) {
        return {
          code: 0,
          data: {
            items: response.data.records || [],
            total: parseInt(response.data.total) || 0,
            current: parseInt(response.data.current) || parseInt(response.data.pageNum) || 1,
            pageSize: parseInt(response.data.size) || parseInt(response.data.pageSize) || 10
          }
        }
      } else if (response.code === 401) {
        checkLoginStatus()
      } else {
        throw new Error(response.msg || '获取数据失败')
      }
    }
  })

  // 表格列定义
  const tableColumns = reactive([
    {
      title: 'ID',
      dataIndex: 'id',
      fieldStatue: 'show',
      type: 'input',
      width: 180
    },
    {
      title: '姓名',
      dataIndex: 'name',
      fieldStatue: 'show',
      type: 'input',
      width: 100
    },
    {
      title: '手机号',
      dataIndex: 'mobile',
      fieldStatue: 'show',
      type: 'input',
      width: 120
    },
    {
      title: '车型',
      dataIndex: 'seriesCode',
      fieldStatue: 'show',
      type: 'input',
      width: 80
    },
    {
      title: '推荐人手机号',
      dataIndex: 'recommendMobile',
      fieldStatue: 'show',
      type: 'input',
      width: 120
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      fieldStatue: 'show',
      type: 'input',
      width: 260
    }
  ])

  // 查询的数据字段
  const searchFields = reactive([
    // {
    //   title: '姓名',
    //   dataIndex: 'name',
    //   isSearch: true,
    //   type: 'input'
    // },
    {
      title: '手机号',
      dataIndex: 'mobile',
      isSearch: true,
      type: 'input'
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      isSearch: true,
      isCustome: true,
      component: DateRange,
      attrs: function () {
        return {}
      },
      ons: function (searchForm) {
        return {
          change: function (val) {
            if (!val || val.length == 0) {
              searchForm.beginTime = undefined
              searchForm.endTime = undefined
              return
            } else {
              searchForm.beginTime = dayjs(val[0]).startOf('day').format('YYYY-MM-DD HH:mm:ss')
              searchForm.endTime = dayjs(val[1]).endOf('day').format('YYYY-MM-DD HH:mm:ss')
            }
          }
        }
      }
    }
  ])

  // table的表头操作按钮
  const headerOps = [
    {
      key: 'export',
      text: () => '导出',
      component: Button,
      attrs: () => ({
        type: 'primary',
        icon: h(ExportOutlined)
      }),
      ons: () => ({
        click: handleExport
      })
    }
  ]

  async function handleExport() {
    try {
      const searchData = searchForm.value
      let submitForm = { ...searchData }

      // 删除空值，但保留 0 和 false
      Object.keys(submitForm).forEach((key) => {
        if (!submitForm[key] && submitForm[key] !== 0 && submitForm[key] !== false) {
          delete submitForm[key]
        }
      })

      const response = await exportWishList(submitForm)

      const blob = new Blob([response], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'star_wish_' + dayjs().format('YYYY-MM-DD_HH-mm') + '.xlsx'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      useMessage().success('导出成功')
    } catch (error) {
      console.error('导出失败:', error)
      useMessage().error('导出失败')
    }
  }

  // 检查登录状态
  const checkLoginStatus = () => {
    const token = localStorage.getItem('wish_access_token')
    isLoggedIn.value = !!token

    if (!isLoggedIn.value) {
      // 初始化环境变量
      const savedEnv = localStorage.getItem('wish_env') || 'prod'
      loginForm.env = savedEnv
      getCaptchaImage()
    } else {
      opts.value.query?.()
    }
  }

  onMounted(() => {
    checkLoginStatus()
  })
</script>

<style lang="less" scoped>
  .login-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 400px;
  }

  .login-card {
    width: 400px;
  }

  .captcha-container {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .captcha-input {
    flex: 1;
  }

  .captcha-image {
    width: 100px;
    height: 40px;
    cursor: pointer;
    border: 1px solid #d9d9d9;
    border-radius: 4px;
  }

  .star-wish-content {
    padding: 16px;
  }
</style>
