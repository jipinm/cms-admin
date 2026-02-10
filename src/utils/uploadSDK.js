import ObsClient from 'esdk-obs-browserjs/src/obs'
// 若找不到ons模块，需在node_modules/esdk-obs-browserjs/src目录下,添加obs.d.ts文件
// 文件内容如下(直接复制下行语句)
// declare module 'esdk-obs-browserjs'

/*
    path: 文件在桶中的地址  一级文件夹/二级文件夹/..../末级文件夹/文件名(string)
    file: 二进制文件(blob)
    getSDKOptions: 获取上传桶参数(api)
 */

import { request } from '@wanxiang/utils';
import axios from 'axios';
import { Session } from './storage';
// const upload = (url, params) => {

//     return request({
//         url: url,
//         method:'POST',
//         data: params
//     })
// }
import { useUserInfo } from '@/stores/userInfo'
import { storeToRefs } from 'pinia'
const stores = useUserInfo()

const upload = axios.create();

export const uploadSDK = async(dir, file, getSDKOptions) => {
    const { userInfos } = storeToRefs(stores)    
    const res = await getSDKOptions();
    const accessKeyId = res.data.accessId;
    const bucket = res.data.bucket;
    const endpoint = res.data.endpoint;
    const policy = res.data.policy;
    const signature = res.data.signature;
    const token = res.data.token;
    const today = res.data.today;
    // post 直传
    // const url = 'https://' + bucket + '.' + endpoint;
    const url = `https://${bucket}.${endpoint}`
    const Timestamp = new Date().getTime();
    //将原始图片名. 去掉
    // 使用最后一个点来分割文件名和扩展名
    const parts = file.name.split('.');
     
    // 获取文件名（去掉最后一个部分，即扩展名）
    const baseName = parts.slice(0, -1).join('.');
    // 获取扩展名（最后一个部分）
    const extension = parts[parts.length - 1];

    const fileUrl = dir + '/' + today + '/' + baseName + '_' + userInfos.value.userName+ '_'  +Timestamp+ '.' + extension;
    const fileName = baseName + '_' + userInfos.value.userName+ '_'  +Timestamp+ '.' + extension
    const fileNameWithoutDir = `${today}/${fileName}`
    const _formData = new FormData();
    _formData.append('key', fileUrl);
    // _formData.append('x-obs-acl', 'public-read');
    _formData.append('content-type', 'text/plain');
    _formData.append('policy', policy);
    _formData.append('AccessKeyId', accessKeyId);
    _formData.append('signature', signature);
    _formData.append('file', file);

    // _formData.append('token', token);


    await upload({
        url,
        method: 'POST',
        data: _formData
    })
    return {
        'bucketName': bucket,
        'fileName': fileName,
        'fileNameWithoutDir': fileNameWithoutDir,
        'fileUrl':fileUrl,
        'originalName': file.name
    }
}