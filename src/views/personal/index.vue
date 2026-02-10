<template>
    <a-card :tab-list="tabList" size="small" class="ant-card ant-card--personal" :active-tab-key="activeKey"
        @tabChange="key => activeKey = key">
        <BaseinfoForm v-show="activeKey === 'baseinfo'" />
        <ResetPasswordForm v-show="activeKey === 'resetpassword'" />
    </a-card>
</template>
<script setup>
import { ref } from 'vue'
import BaseinfoForm from './components/baseinfo-form'
import ResetPasswordForm from './components/reset-password-form'
const activeKey = ref('baseinfo')
const tabList = [
    { key: 'baseinfo', tab: '基本信息' },
    { key: 'resetpassword', tab: '重置密码' }
]
</script>