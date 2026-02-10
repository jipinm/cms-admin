//读取本目录下的翻译清单.xlsx文件中的B端页面瑞龙-译文（中-英）sheet页
const XLSX = require('xlsx')
const fs = require('fs')

//获取当前目录
const currentDir = process.cwd()
//打印当前目录
console.log('当前目录：', currentDir)

// 读取Excel文件
const workbook = XLSX.readFile('scripts/翻译清单.xlsx')
const sheetName = 'B端页面瑞龙-译文（中-英）'

//读取3、4、5列
const sheet = workbook.Sheets[sheetName]
const range = XLSX.utils.decode_range(sheet['!ref'])
const translations = {}

let count = 0

for (let row = range.s.r; row <= range.e.r; row++) {
  let key = sheet[XLSX.utils.encode_cell({ r: row, c: 2 })]
  let zh = sheet[XLSX.utils.encode_cell({ r: row, c: 3 })]
  let en = sheet[XLSX.utils.encode_cell({ r: row, c: 4 })]

  //如果key为undefined，则跳过
  if (!key) continue
  //key去除空格

  key = key.v.trim()
  zh = zh ? zh.v : ''
  en = en ? en.v : ''

  translations[key] = {
    zh: zh,
    en: en
  }

  count++
}

//打印count
console.log('翻译数量：', count)

//获取src/i18n/zh.js导出的对象
const zhTranslations = require('../src/i18n/zh.js')
//深拷贝zhTranslations
const zhTranslationsCopy = JSON.parse(JSON.stringify(zhTranslations))
const enTranslations = {}

//遍历zhTranslations，将key相同的翻译添加到translations中
let sum = 0
let match = 0
for (const key in zhTranslations) {
  sum++
  if (translations[key]) {
    zhTranslations[key] = translations[key].zh
    enTranslations[key] = translations[key].en
    //删除translations中的key
    delete translations[key]
    delete zhTranslationsCopy[key]
    match++
  }
}

//打印匹配数量
console.log('匹配数量：', match)
//打印剩余数量
console.log('剩余数量：', sum - match)
//打印translations的属性数量
console.log('剩余翻译数量：', Object.keys(translations).length)

//将enTranslations写入src/i18n/en.js
fs.writeFileSync('src/i18n/en.js', `module.exports = ${JSON.stringify(enTranslations, null, 2)}`)
//将zhTranslations写入src/i18n/zh.js
fs.writeFileSync('src/i18n/zh.js', `module.exports = ${JSON.stringify(zhTranslations, null, 2)}`)
//将translations写入src/i18n/translations.js
fs.writeFileSync(
  'src/i18n/translations.js',
  `module.exports = ${JSON.stringify(translations, null, 2)}`
)
//将zhTranslationsCopy写入待翻译清单.xlsx中
const workbookCopy = XLSX.utils.book_new()
const worksheetCopy = XLSX.utils.aoa_to_sheet([
  ['key', 'zh'],
  ...Object.entries(zhTranslationsCopy)
])
XLSX.utils.book_append_sheet(workbookCopy, worksheetCopy, '待翻译清单')
XLSX.writeFile(workbookCopy, 'scripts/待翻译清单.xlsx')

console.log('翻译完成！')
