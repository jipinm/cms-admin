<template>
    <a-row type="flex" justify="end">
        <template v-for="(item) in prpos.options" :key="item.btnName" >
            <chery-button :btnType="item.btnType" :btnName="item.btnName" 
            :btnTitle="item.btnTitle" :optionType="item.optionType"
            :icon="item.icon" @btnClick="handleBtnclick(item)"
            ></chery-button>   
        </template>
        <slot name="default" />
    </a-row>
</template>
<script setup>
    import { defineProps, defineEmits } from 'vue';
    const prpos = defineProps({
        options: {
            type: Array,
            default : () => {}
        }
    })
    const emit = defineEmits("handleBtn")
    const handleBtnclick = (item) => {
        emit("handleBtn", item.btnCallBack)
    }
</script>