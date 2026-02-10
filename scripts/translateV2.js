const XLSX = require('xlsx')
const fs = require('fs')
const path = require('path')

const languageList = {
  zh: 'zh-CN',
  en: 'en-GB'
}

//excel文档对象
let excelObject = {}
const readExcel = () => {
  if (arg1) {
    const filePath = path.join(__dirname, arg1)
    // 读取 Excel 文件
    const workbook = XLSX.readFile(filePath)
    // 获取第一个工作表的名称
    const sheetName = workbook.SheetNames[0]
    // 获取工作表
    const worksheet = workbook.Sheets[sheetName]
    // 将工作表转换为 JSON 格式
    const data = XLSX.utils.sheet_to_json(worksheet)

    //处理表格数据
    for (let i = 0; i < data.length; i++) {
      excelObject[String(data[i]['md5'])] = data[i]
    }
  }
  compareData()
}
//读取国际化文件
const localObjectZh = require('../src/i18n/zh.js')
//处理数据 {en:{md5:''}}
let lanuageFileList = {}
//未翻译的数据 {md5:{md5: '', module: '', 'zh-CN': '', 'en-GB': ''}}
let untranslatedObject = {}
const compareData = () => {
  for (const [langKey, langCode] of Object.entries(languageList)) {
    if (langKey == 'zh') continue
    const localLangFilePath = `../src/i18n/${langKey}.js`
    const localLangFile = require(localLangFilePath)
    const localLangObject = { ...localLangFile }
    for (const [keyZh, valueZh] of Object.entries(localObjectZh)) {
      // const keyZh = String(mdf)
      if (excelObject[keyZh]) {
        //  判断翻译文档里面有没有翻译的值，没有就填js文件里面值，如果js文件没有对应的值 就填⚠️未翻译⚠️
        lanuageFileList[langKey] = lanuageFileList[langKey] || {}
        lanuageFileList[langKey][keyZh] =
          excelObject[keyZh][langCode] && excelObject[keyZh][langCode] != ''
            ? excelObject[keyZh][langCode]
            : localLangObject[keyZh] && localLangObject[keyZh] != ''
            ? localLangObject[keyZh]
            : `⚠️${valueZh}⚠️`
      } else {
        untranslatedObject[keyZh] = untranslatedObject[keyZh] || {
          md5: keyZh,
          module: '',
          'zh-CN': valueZh
        }
        //如果翻译文档里面没有这个md5，就为新增的翻译
        // untranslatedObject[keyZh][langCode] = localLangObject[keyZh] ? localLangObject[keyZh] : ''
        untranslatedObject[keyZh][langCode] =
          localLangObject[keyZh] &&
          localLangObject[keyZh] != '' &&
          localLangObject[keyZh].indexOf('⚠️') < 0
            ? localLangObject[keyZh]
            : ''
        //en.js
        lanuageFileList[langKey] = lanuageFileList[langKey] || {}
        lanuageFileList[langKey][keyZh] =
          localLangObject[keyZh] && localLangObject[keyZh] != ''
            ? localLangObject[keyZh]
            : `⚠️${valueZh}⚠️`
      }
    }
  }
  updateLanguageFile()
  createExtraExcel()
}

//更新src/i18n里面的语言文件
const updateLanguageFile = () => {
  for (const [key, value] of Object.entries(lanuageFileList)) {
    // 构造要写入的字符串（将对象转换为 module.exports 格式）
    const fileContent = `module.exports = ${JSON.stringify(value, null, 2)}\n`
    const filePath = path.join(__dirname, `../src/i18n/${key}.js`)
    // 写入文件
    fs.writeFile(filePath, fileContent, 'utf8', (err) => {
      if (err) {
        console.error('Error writing file:', err)
      } else {
        console.log('File has been updated with new data.')
      }
    })
  }
}
//将新增的中文添加到文件夹中
const createExtraExcel = () => {
  if (Object.keys(untranslatedObject).length < 1) {
    return
  }
  let item1 = []
  let data = []
  //let item1 = ['md5', 'module', 'zh-CN', 'en-GB']
  for (const [key, value] of Object.entries(untranslatedObject)) {
    if (item1.length < 1) {
      item1 = [...Object.keys(value)]
      data.push(item1)
    }
    let item = []
    for (let itemKey of item1) {
      item.push(value[itemKey])
    }
    data.push(item)
    //let item = [key, '', value['zh-CN'], value['en-GB']]
    // data.push(item)
  }
  // 创建一个新的工作簿
  const workbook = XLSX.utils.book_new()
  // 将数据转换为工作表格式
  const worksheet = XLSX.utils.aoa_to_sheet(data)
  // 将工作表添加到工作簿
  XLSX.utils.book_append_sheet(workbook, worksheet, '前端翻译')
  // 写入 Excel 文件
  const filePath = path.join(__dirname, '翻译清单-新增.xlsx')
  XLSX.writeFile(workbook, filePath)
  console.log('Excel 文件创建成功！')
}

// readExcel()
// 获取传入的参数 第一个是文件名  第二个是sheet名
const args = process.argv.slice(2) // 获取从第三个位置开始的参数
const [arg1] = args
readExcel()
