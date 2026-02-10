<template>
    <a-form class="baseinfo-form" :model="form" v-bind="layout" validateTrigger="blur" name="baseinfo"
        :validate-messages="validateMessages" @finish="onFinish">
        <a-form-item label="头像">
            <a-upload action="/upload.do" list-type="picture-card" :show-upload-list="false"
                :before-upload="beforeUpload" @change="handleAvatarChange" :customRequest="handleHttpRequest">
                <img v-if="form.avatar" :src="form.avatar" alt="avatar"
                    style="width: 100%;height: 100%;object-fit: cover;" />
                <div v-else-if="loading.uploadAvatar">
                    <LoadingOutlined />
                </div>
                <div v-else>
                    <PlusOutlined />
                </div>
                <div v-if="form.avatar" class="avatar-mask">
                    <div class="avatar-mask-content">
                        <a-button class="remove-avatar" @click.stop="form.avatar = null" type="text"
                            :icon="h(CloseOutlined)" size="small"></a-button>
                    </div>
                </div>
            </a-upload>
        </a-form-item>
        <a-form-item name="nickname" label="昵称" :rules="[{ required: true }]">
            <a-input v-model:value="form.nickname" />
        </a-form-item>
        <a-form-item name="phone" label="手机号码" :rules="[{ type: 'pattern', pattern: /^(\+?0?86-?)?1[3-9]\d{9}$/ }]">
            <a-input v-model:value="form.phone" />
        </a-form-item>
        <a-form-item name="email" label="邮箱" :rules="[{ type: 'email' }]">
            <a-input v-model:value="form.email" />
        </a-form-item>
        <a-form-item :wrapper-col="{ offset: 4 }">
            <a-button type="primary" html-type="submit" :loading="loading.save">保存</a-button>
        </a-form-item>
    </a-form>
</template>
<script setup>
import { onMounted, reactive, shallowReactive, h } from 'vue';
import { message } from 'ant-design-vue';
import request from '@/utils/request'
import * as apis from '@/api/login'
import { LoadingOutlined, PlusOutlined, CloseOutlined } from '@ant-design/icons-vue'
const layout = {
    labelCol: { span: 4 },
    wrapperCol: { span: 20 },
};
const validateMessages = {
    required: '必填',
    types: {
        email: '${label} 格式错误!'
    },
    pattern: {
        mismatch: '${label} 格式错误!'
    }
};
const loading = reactive({
    save: false,
    uploadAvatar: false
})

const form = shallowReactive({
    nickname: null,
    email: null,
    phone: null,
    avatar: null
});
const onFinish = async () => {
    try {
        loading.save = true
        await request({ url: '/admin/users/baseinfo/update', method: 'put', data: form })
        message.success('保存成功')
        loading.save = false
    } catch (error) {
        loading.save = false
    }
};

const beforeUpload = (file) => {
    const isAllowType = file.type === 'image/jpeg' || file.type === 'image/png';
    if (!isAllowType) {
        message.warning('图片格式必须为: JPEG、PNG!');
    }
    const isAllowSize = file.size / 1024 / 1024 < 2;
    if (!isAllowSize) {
        message.warning.error('图片大小不能超过2M');
    }
    form.avatar = URL.createObjectURL(file)
    return isAllowType && isAllowSize;
}

const handleAvatarChange = (info) => {
    if (info.file.status === 'uploading') {
        loading.uploadAvatar = true
        return;
    } else {
        loading.uploadAvatar = false
    }

    if (info.file.status === 'done') {
        this.imageUrl = info.file.response.url;
        this.loading = false;
    } else if (info.file.status === 'error') {
        message.warning.error('Failed to upload image!');
        this.loading = false;
    }
}

const handleHttpRequest = ({ file, onError, onSuccess }) => {
    const postUrl = '/admin/files/upload'
    const uploadForm = new FormData()
    uploadForm.append('file', file)
    uploadForm.append('type', postUrl)
    request({ url: postUrl, method: 'post', data: uploadForm }).then((res) => {
        onSuccess({ name: res.data?.name ?? '', url: res.data?.url }, file)
        message.success(res.msg ?? '上传成功')
    }).catch((err) => {
        message.error(err.msg ?? '上传失败')
        onError(err)
    })
}

const loadUserInfo = async () => {
    const userInfo = await apis.getUserInfo();
    Object.assign(form, {
        nickname: userInfo.data.nickname,
        email: userInfo.data.email,
        phone: userInfo.data.phone,
        avatar: userInfo.data.avatar
    })
}

onMounted(() => {
    loadUserInfo()
})

</script>
<style scoped>
.baseinfo-form {
    width: 600px;
}

:deep(.ant-upload-wrapper.ant-upload-picture-card-wrapper .ant-upload.ant-upload-select) {
    width: 140px;
    height: 140px;
}

.avatar-mask {
    position: absolute;
    inset: 0;
    display: flex;
    justify-content: flex-end;
    color: #fff;
    background: rgba(0, 0, 0, 0.1);
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.3s;
    width: 138px;
    height: 138px;
}

:deep(.ant-upload-wrapper.ant-upload-picture-card-wrapper .ant-upload.ant-upload-select:not(.ant-upload-disabled):hover) {
    border: none;
}

:deep(.ant-upload-wrapper.ant-upload-picture-card-wrapper .ant-upload.ant-upload-select) {
    border: none;
    margin-inline-end: 0px;
    margin-bottom: 0px;
}

:deep(.ant-upload) .avatar-mask:hover {
    opacity: 1;
}

.avatar-mask-content {
    height: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.remove-avatar {
    color: #333333;
    font-size: 12px;
}
</style>