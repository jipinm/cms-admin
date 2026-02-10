<template>
  <div class="other">
    <a href="https://www.chery.cn/" @click="onGio('品牌官网')" target="_blank"
      >品牌官网 <LinkOutlined
    /></a>
    <div class="mt-[16px] mx-[-20px] pl-[20px] pb-[16px] border-b border-[#DCDFE6]">
      <a
        class="mr-[32px]"
        @click="onGio('汽车之家')"
        href="https://ics.autohome.com.cn/account/login"
        target="_blank"
        >汽车之家 <LinkOutlined
      /></a>
      <a class="mr-[32px]" @click="onGio('易车')" href="https://www.yichehuoban.cn/" target="_blank"
        >易车 <LinkOutlined
      /></a>
      <a
        class="mr-[32px]"
        @click="onGio('懂车帝')"
        href="https://www.autoengine.com/jdc/cps/home"
        target="_blank"
        >懂车帝 <LinkOutlined
      /></a>
      <a
        href="https://testdrive.mychery.com/dealer/#/Home"
        @click="onGio('试驾小程序')"
        target="_blank"
        >试驾小程序 <LinkOutlined
      /></a>
    </div>
    <p class="mt-[16px] text-[#4e5969] text-[14px]">车主APP下载</p>
    <div class="mt-[12px] qr">
      <div class="text-center inline-block">
        <img src="/download-qr.png" class="inline-block" />
        <p>IOS版</p>
      </div>
      <div class="text-center inline-block ml-[20px]">
        <img src="/download-qr.png" class="inline-block" />
        <p>Android版</p>
      </div>
    </div>
  </div>
</template>
<script setup name="galleryOther">
  import { useUserInfo } from '@/stores/userInfo'
  import { LinkOutlined } from '@ant-design/icons-vue'

  // 点击 埋点
  const onGio = (title) => {}
</script>

<style scoped lang="less">
  .other {
    padding: 0 20px;
  }
  a {
    color: #4e5969;
  }
  a:hover {
    color: #69b1ff;
    background-color: transparent;
    text-decoration: underline;
  }
  .qr {
    color: #3d3d3d;
    font-size: 14px;
    img {
      display: inline-block;
      width: 100px;
      padding: 7px;
      background: #fff;
      border: 1px solid #f0f0f0;
      border-radius: 5px;
    }
    p {
      margin-top: 12px;
    }
  }
</style>
