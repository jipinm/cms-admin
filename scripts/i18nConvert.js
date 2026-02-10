const path = require('path')
const fs = require('fs')

const glob = require('glob')
const cheerio = require('cheerio')

const files = glob.sync('src/**/*.@(*)')

const lodash = require('lodash')

const cwd = process.cwd()

let obj = {}

// const collectI18n = () => {
//   files.forEach(async (file) => {
//     // console.log('files: ', file)
//     const isEN = file.endsWith('/en.js')
//     const isCn = file.endsWith('/zh-cn.js')

//     if (isEN || isCn) {
//       fs.copyFileSync(path.join(cwd, file), path.join(cwd, `src/i18n/${file.replace(/\//g, '_')}`))
//     }
//   })

//   files.forEach(async (file) => {
//     const isEN = file.endsWith('/en.js')
//     const isCn = file.endsWith('/zh-cn.js')

//     if (isEN || isCn) {
//       fs.rm(
//         path.join(cwd, file.split('/').slice(0, -1).join('/')),
//         { recursive: true, force: true },
//         (err) => {
//           if (err) {
//             console.log(err)
//           }
//         }
//       )
//     }
//   })
// }

// collectI18n()
// 原始 多语言标记去除 转化为中文输入至文件
const convertI18n2Cn = () => {
  files.forEach(async (file) => {
    if (file.endsWith('zh-cn.js')) {
      try {
        let json = fs.readFileSync(path.join(cwd, file)).toString()

        json = json.replace(/export default/g, '')
        json = json.replace(/;/g, '')
        json = eval(`json=${json}`)
        lodash.merge(obj, json)
      } catch (e) {}
    }
  })

  files.forEach(async (file) => {
    if (file.endsWith('.vue') || file.endsWith('.js')) {
      let source = fs.readFileSync(path.join(cwd, file)).toString()
      source = source.replace(/[\$|\s]t\('(.+?)'\)/g, (_, k) => {
        try {
          let val
          k = k.replace(/'/g, '')
          val = eval(`val = obj.${k}`)
          return `'${val || k}'`
        } catch (e) {
          console.log('---------', k)
        }
      })
      fs.writeFileSync(path.join(cwd, file), source)
    }
  })
}
convertI18n2Cn()
