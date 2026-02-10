/*
 * @Date: 2024-09-06 08:57
 * @LastEditTime: 2024-10-19 08:42
 * @FilePath: \core-ui\scripts\translate.js
 * @Description:
 */
const XLSX = require('xlsx')
const fs = require('fs')
const path = require('path')
var axios = require('axios')
var tenant_access_token = ''
var ticket = ''
var file_token = ''
//获取token
const getToken = async () => {
  var data = JSON.stringify({
    app_id: 'cli_a6502a77a1a8500c',
    app_secret: '2dJvyRh0ufUMMLDDNLAC5gL2xEaJFzCz'
  })

  var config = {
    method: 'POST',
    url: 'https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal',
    headers: {
      'Content-Type': 'application/json'
    },
    data: data
  }
  try {
    const response = await axios(config)
    tenant_access_token = response.data.tenant_access_token
    console.log('获取token成功', tenant_access_token)
    createTask()
  } catch (error) {
    console.log('获取token失败')
  }
}

//创建导出任务
const createTask = async () => {
  var data = JSON.stringify({
    file_extension: 'xlsx',
    //在线文档的token
    token: 'TZvTsYeY1hb44ituLf2ciXKWnLd',
    type: 'sheet'
  })

  var config = {
    method: 'POST',
    url: 'https://open.feishu.cn/open-apis/drive/v1/export_tasks',
    headers: {
      Authorization: 'Bearer ' + tenant_access_token,
      'Content-Type': 'application/json'
    },
    data: data
  }
  try {
    const response = await axios(config)
    ticket = response.data.data.ticket
    console.log('创建导出任务成功ticket', ticket)
    queryTask()
  } catch (error) {
    console.log('创建导出任务失败')
  }
}

//查询导出任务结果
const queryTask = async () => {
  var config = {
    method: 'GET',
    url:
      'https://open.feishu.cn/open-apis/drive/v1/export_tasks/' +
      ticket +
      '?token=TZvTsYeY1hb44ituLf2ciXKWnLd',
    headers: {
      Authorization: 'Bearer ' + tenant_access_token
    }
  }
  try {
    const response = await axios(config)
    console.log('查询导出任务结果成功', response.data.data.result)
    if (response.data.data.result.job_status == 0) {
      file_token = response.data.data.result.file_token
      //导出任务成功
      downloadFile()
    } else {
      setTimeout(() => {
        queryTask()
      }, 1000)
    }
  } catch (error) {
    console.log('查询导出任务结果失败', error)
  }
}

//下载导出的文件
const downloadFile = async () => {
  var config = {
    method: 'GET',
    url: 'https://open.feishu.cn/open-apis/drive/v1/export_tasks/file/' + file_token + '/download',
    responseType: 'arraybuffer',
    headers: {
      Authorization: 'Bearer ' + tenant_access_token
    }
  }
  try {
    const response = await axios(config)
    console.log('下载文件成功', response.data)
    const filePath = path.join(__dirname, 'WEB翻译清单.xlsx')
    fs.writeFileSync(filePath, response.data)
    console.log('文件已成功保存到: ', filePath)
    readExcel()
  } catch (error) {
    console.log('下载文件失败', error)
  }
}

//读取excel文件
const xlsx = require('xlsx')
//读取国际化文件
const localObjectZh = require('../src/i18n/zh.js')
//读取国际化文件
const localObjectEnFile = require('../src/i18n/en.js')
const localObjectEn = {...localObjectEnFile}
const readExcel = () => {
  const filePath = path.join(__dirname, arg1)
  // 读取 Excel 文件
  const workbook = xlsx.readFile(filePath)
  // 获取第一个工作表的名称
  const sheetName = workbook.SheetNames[0]
  // 获取工作表
  const worksheet = workbook.Sheets[sheetName]
  // 将工作表转换为 JSON 格式
  const data = xlsx.utils.sheet_to_json(worksheet)

  //处理表格数据
  var excelObjectEn = {}
  var excelObjectZh = {}
  for (let i = 0; i < data.length; i++) {
    excelObjectEn[String(data[i]['recordId'])] = data[i]['en-GB']
    excelObjectZh[String(data[i]['recordId'])] = data[i]['base']
  }
  compareData(excelObjectZh, excelObjectEn)
}
var newLocalObjectEn = {}
const compareData = (excelObjectZh, excelObjectEn) => {
  var extraObjectZh = {}
  for (const [key, value] of Object.entries(localObjectZh)) {
    if (excelObjectZh[key]) {
      newLocalObjectEn[key] = excelObjectEn[key]
    } else {
      extraObjectZh[key] = value
      if(localObjectEn[key]) {
        newLocalObjectEn[key] = localObjectEn[key]
      }
    }
  }
  // 构造要写入的字符串（将对象转换为 module.exports 格式）
  const fileContent = `module.exports = ${JSON.stringify(newLocalObjectEn, null, 2)};\n`
  const filePath = path.join(__dirname, '../src/i18n/en.js')
  // 写入文件
  fs.writeFile(filePath, fileContent, 'utf8', (err) => {
    if (err) {
      console.error('Error writing file:', err)
    } else {
      console.log('File has been updated with new data.')
    }
  })
  createExtraExcel(extraObjectZh)
}

// getToken()

//将新增的中文添加到文件夹中
const createExtraExcel = (extraObjectZh) => {
  var data = [['entityName', 'fieldName', 'recordId', 'base', 'en-GB', '创建时间', '数据来源']]
  for (const [key, value] of Object.entries(extraObjectZh)) {
    var enValue = newLocalObjectEn[key] ? newLocalObjectEn[key] : ''
    console.log(enValue)
    var item = ['', '', key, value, enValue, new Date()]
    data.push(item)
  }
  // 创建一个新的工作簿
  const workbook = XLSX.utils.book_new()
  // 将数据转换为工作表格式
  const worksheet = XLSX.utils.aoa_to_sheet(data)
  // 将工作表添加到工作簿
  XLSX.utils.book_append_sheet(workbook, worksheet, 'B端页面瑞龙-译文(中-英)')
  // 写入 Excel 文件
  const filePath = path.join(__dirname, 'WEB翻译清单-新增.xlsx')
  XLSX.writeFile(workbook, filePath)
  console.log('Excel 文件创建成功！')
}

// readExcel()
// 获取传入的参数 第一个是文件名  第二个是sheet名
const args = process.argv.slice(2) // 获取从第三个位置开始的参数
const [arg1] = args
readExcel()
