<template>
  <a-result status="404" title="404" sub-title="对不起，您访问的页面不存在。" class="block">
    <template #extra>
      <a-button type="primary" @click="goHome">返回首页</a-button>
      <a-button type="dashed" @click="goBack">返回上一页</a-button>
    </template>
  </a-result>
</template>

<script>
export default {
  methods: {
    goHome() {
      location.href = "/";
    },
    goBack() {
      this.$router.go(-1);
    },
  },
};
</script>
<style lang="css" scpoed>
.block{
  /* background-color: aqua;
  display: flex;
  justify-content: center;
  height: 100%; */
  height: 600px;
  margin-top: calc((100vh - 600px) / 2);
}
</style>
