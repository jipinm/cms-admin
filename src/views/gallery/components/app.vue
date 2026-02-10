<template>
  <a-card class="gallery-app" title="应用中心">
    <a-row :gutter="[24, 20]">
      <a-col v-for="(item, index) in appList" :key="index" :span="5">
        <div @click="handleClick(item)" class="box">
          <img :src="item.icon" />
          <span class="app-icon_title">{{ item.title }}</span>
        </div>
      </a-col>
    </a-row>
  </a-card>
</template>
<script setup name="galleryApp">
  import { useUserInfo } from '@/stores/userInfo'
  const appList = reactive([
    {
      title: 'E奇学',
      icon: '/app/icons1/e.svg',
      disabled: false,
      url: 'http://gntms.chery.cn'
    },
    {
      title: '协同平台',
      icon: '/app/icons1/coordination.svg',
      disabled: false,
      url: 'https://qd.mychery.com:5443/wxqyh/manager/login.jsp'
    },
    {
      title: 'SCRM',
      icon: '/app/icons1/line.svg',
      disabled: false,
      // url: 'https://scrm-gf.mychery.com/login/login',
      url: import.meta.env.VITE_HOME_APP_SCRM
    },
    {
      title: '核销系统',
      icon: '/app/icons1/he-xiao-xi-tong.svg',
      disabled: false,
      url: 'https://h5coupon.chery.cn/login'
    },
    {
      title: '透明展厅',
      icon: '/app/icons1/tou-ming-zhan-ting.svg',
      disabled: false,
      url: 'https://tmzt-smart.mychery.com/'
    },
    {
      title: 'EPCM',
      icon: '/app/icons1/epcm.svg',
      disabled: false,
      url: 'https://qrepcm.mychery.com/#/login'
    },
    {
      title: '技术奇瑞试驾助手',
      icon: '/app/icons1/helper.svg',
      disabled: false,
      url: 'https://testdrive.mychery.com/dealer/#/Home'
      //     管理员：https://testdrive.mychery.com/#/Home
      // 经销商：https://testdrive.mychery.com/dealer/#/Home
    },
    // {
    //   title: '听鉴',
    //   icon: '/app/icons1/ting-jian.svg',
    //   disabled: false,
    //   url: 'https://xfnlp.mychery.com/qirui_quality_report/#/login?redirect=/function-use/invite'
    // },
    {
      title: '奇瑞销售DCS',
      icon: '/app/icons1/dcs.svg',
      disabled: true,
      url: 'http://gndcs.mychery.com/#/home'
    },
    {
      title: '奇瑞服务DMS',
      icon: '/app/icons1/dms.svg',
      disabled: false,
      url: 'https://dms.mychery.com/login/?redirect_uri=https%3A%2F%2Fdms.mychery.com%2F%23%2F'
    },
    {
      title: 'DTC',
      icon: '/app/icons1/dtc.svg',
      disabled: false,
      url: 'https://dtc.mychery.com'
    }
  ])

  const handleClick = (item) => {
    if (!item.disabled) {
      window.open(item.url)
    } else {
      // useMessage().warning('敬请期待')
    }
  }
</script>

<style scoped>
  .gallery-app {
    margin-bottom: 10px;
  }
  .ant-col-5 {
    display: block;
    flex: 0 0 20%;
    max-width: 20%;
  }
  .box {
    display: grid;
    place-items: center;
    cursor: pointer;
  }
  .app-icon_title {
    margin-top: 12px;
    color: #3d3d3d;
    font-size: 13px;
    white-space: nowrap;
  }
</style>
