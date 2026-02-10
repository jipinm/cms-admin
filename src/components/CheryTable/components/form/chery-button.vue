<template>
    <a-button :class="[btn, typeClass]" @click="handleClick">{{props.btnTitle}}
        <Icon :icon="props.icon"></Icon>
    </a-button>
</template>
<script setup>
    import {Icon} from '../../../../utils/icon';
    import { ref, defineProps, defineEmits, onMounted } from 'vue';
    const props = defineProps({
            btnName: {  // 按钮主键key
                type: String,
                require: true
            },
            btnTitle: {  // 按钮名称
                type: String,
                require: true
            },
            
            btnCallBack: {  //按钮功能回调
                type: Function,
                default: ()=> {}
            },
            btnType: {
                type: String,
                default: 'primary'
                // primary       #409eff
                // success       #67c23a
                // warning       #e6a23c
                // danger        #f56c6c
                // info          #909399
            },
            icon: {
                type: String, 
                require: true
            },
            optionType: {
                type: String,
                default: () => {
                    return 'custom'
                }
            }
    })
    const typeClass = ref('')
    const btn = ref('btn')
    onMounted(()=> {
        typeClass.value = props.btnType
    })
    const emit = defineEmits(['btnClick'])
    
    const handleClick = () => {
        if (props.optionType === 'upload'){
            // 上传处理
        }
        if (props.optionType === 'download'){
            // 下载处理 
        }
        emit('btnClick')
    }
</script>
<style scoped> 
    .btn {
        margin-left: 10px;
    }
</style>