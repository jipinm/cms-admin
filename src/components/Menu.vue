<script setup>
  import { ref, reactive } from 'vue'
  import { useRouter } from 'vue-router'
  const selectedKeys = ref(['1'])
  const collapsed = defineModel()

  import menuData from '../json/menu.js'

  const items = reactive(menuData)

  const emit = defineEmits(["getMenu"])

  const router = useRouter()

  const navigation = (node) => {
    const menu = menuData.filter(item=>item.key===node.keyPath[0]);
    const menuChild = menu[0].children.filter(item=> item.key===node.keyPath[1])
    emit("getMenu",menu[0].label, menuChild[0].label)
    router.push({
      name: node.key
    })
  }
</script>

<template>
  <a-menu
    v-model:selectedKeys="selectedKeys"
    theme="light"
    mode="inline"
    style="height: calc(100vh - 56px); overflow: auto;scrollbar-width: none;"
    :inline-collapsed="collapsed"
    :items="items"
    @click="navigation"
  >
  </a-menu>
</template>

<style scoped>
  
.a-menu::-webkit-scrollbar {
    display: none; /* 对于Webkit浏览器隐藏滚动条 */
}
</style>
