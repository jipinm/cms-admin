<template>
  <div class="scrollbar">
    <div :ref="(el) => (wrapRef = el)" class="scrollbar__wrap">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Scrollbar',
  data() {
    return {
      wrapRef: null
    }
  },
  methods: {
    update() {
      console.log('scroll update')
    }
  }
}
</script>
<style scoped lang="scss">
:v-deep(.scrollbar) {
  width: 100%;
  height: 100%;
  .scrollbar__wrap {
    width: 100%;
    height: 100%;
    overflow: auto;
  }
}
</style>
