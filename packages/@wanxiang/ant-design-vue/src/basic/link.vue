<!-- import { Link as ALink } from 'ant-design-vue'

const Link = { ...ALink, name: 'Link' }

export default Link -->

<template>
  <Button v-bind="rawAttrs" :href="href" :target="target"><slot></slot></Button>
</template>

<script setup>
import { useAttrs } from 'vue'
import Button from './button.vue'

defineProps({
  href: String,
  target: String
})

const rawAttrs = useAttrs()
</script>
