<template>
  <div>
    <button @click="togglePopover" ref="triggerBtn"> Toggle Popover </button>
    <div ref="popoverRef" class="popover" v-if="isPopoverVisible">
      <slot></slot>
    </div>
  </div>
</template>

<script>
  import { ref, onMounted, onUnmounted } from 'vue'

  export default {
    name: 'Popover',
    setup() {
      const isPopoverVisible = ref(false)
      const popoverRef = ref(null)
      const triggerBtn = ref(null)

      const togglePopover = () => {
        isPopoverVisible.value = !isPopoverVisible.value
      }

      const handleDocumentClick = (event) => {
        if (
          isPopoverVisible.value &&
          popoverRef.value &&
          !popoverRef.value.contains(event.target) &&
          !triggerBtn.value.contains(event.target)
        ) {
          isPopoverVisible.value = false
        }
      }

      onMounted(() => {
        document.addEventListener('click', handleDocumentClick)
      })

      onUnmounted(() => {
        document.removeEventListener('click', handleDocumentClick)
      })

      return {
        isPopoverVisible,
        togglePopover,
        popoverRef,
        triggerBtn
      }
    }
  }
</script>

<style scoped>
  .popover {
    position: absolute;
    background-color: #fff;
    border: 1px solid #ccc;
    padding: 10px;
    z-index: 1000;
  }
</style>
