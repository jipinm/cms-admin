import { useUserInfo } from '@/stores/userInfo'
import { storeToRefs } from 'pinia'
const stores = useUserInfo()

export const uploadSDK = async (dir, file, getSDKOptions,onProgress) => {
    return new Promise((resolve, reject) => {
      getSDKOptions().then(async (res) => {
        const { userInfos } = storeToRefs(stores)    
        // const res = await getSDKOptions();
        const accessKeyId = res.data.accessId;
        const bucket = res.data.bucket;
        const endpoint = res.data.endpoint;
        const policy = res.data.policy;
        const signature = res.data.signature;
        const token = res.data.token;
        const today = res.data.today;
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
        const _formData = new FormData();
        _formData.append('key', fileUrl);
        // _formData.append('x-obs-acl', 'public-read');
        _formData.append('content-type', 'text/plain');
        _formData.append('policy', policy);
        _formData.append('AccessKeyId', accessKeyId);
        _formData.append('signature', signature);
        _formData.append('file', file);

        const xhr = new XMLHttpRequest();
  
        xhr.open('POST', url, true);
        // xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
  
        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            const percent = Math.round((event.loaded * 100) / event.total);
            onProgress({ percent: percent, file }, file); // 确保这里传递了正确的参数
          }
        };
  
        xhr.onload = () => {
          // if (xhr.status === 200) {
            resolve({
              bucketName: bucket,
              fileName,
              fileUrl,
              originalName: file.name
            });
          // } else {
          //   reject(new Error('Upload failed'));
          // }
        };
  
        xhr.onerror = () => {
          reject(new Error('Network Error'));
        };
  
        xhr.send(_formData);
      }).catch(error => reject(error));
    });
  };
  
  