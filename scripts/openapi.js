/*
 * @Date: 2024-04-11 14:59
 * @LastEditTime: 2024-04-11 18:32
 * @FilePath: /core-ui-ele/scripts/openapi.js
 * @Description:
 */

const fs = require('fs')
const path = require('path')
const http = require('http')

const dir = path.resolve(__dirname, '../src/api')

const map = {
  community: 'http://10.2.5.133:32226/community/v3/api-docs',
  marketing: 'http://10.2.5.133:32226/marketing/v3/api-docs'
}

const prepend = "import request from '@/utils/request'\n"

const getSwaggerJson = (target) => {
  return new Promise((resolve) => {
    http.get(target, (res) => {
      let list = []
      console.log('拉取Swagger JSON')
      res.on('data', (chunk) => list.push(chunk))

      res.on('end', () => {
        console.log('拉取Swagger JSON 成功')
        const swagger = JSON.parse(Buffer.concat(list).toString())
        resolve(swagger)
      })
    })
  })
}

const checkExistDir = (dirName) => {
  const _dir = path.join(dir, dirName)
  console.log(_dir)
  try {
    if (!fs.existsSync(_dir)) {
      console.log('创建目录：' + _dir)
      fs.mkdirSync(_dir, { recursive: true })
      console.log('创建目录成功：' + _dir)
    }
  } catch (e) {
    console.error(e)
  }
}

const getApis = (json) => {
  const result = {}
  for (let i in json.tags) {
    const item = json.tags[i]
    result[item.name] = { ...item, children: [] }
  }
  for (let url in json.paths) {
    const group = json.paths[url]
    ;['post', 'delete', 'put', 'get'].forEach((method) => {
      const _item = group[method]
      if (_item) {
        const item = {
          method,
          url,
          ..._item
        }

        try {
          const tag = item.tags[0]
          let group = result[tag]
          if (!group) {
            result[tag] = {
              name: tag,
              description: tag,
              children: []
            }
          }

          const list = result[tag].children
          list.push(item)
        } catch (e) {
          console.log(item.tags)
        }
      }
    })
  }

  return result
}

const createApiFiles = async (key) => {
  const url = map[key]
  const swaggerJson = await getSwaggerJson(url)
  console.log(swaggerJson)
  const apis = getApis(swaggerJson)
  checkExistDir(key)

  for (let i in apis) {
    console.log('写入文件：' + i)
    writeApiFile(key, apis[i], true)
  }
}
const dynamicUrlParams = (obj) => {
  // 注释
  let description = obj.description || obj.summary
  // 函数名称
  let funName = obj.operationId
  // 函数url
  if (obj.url.indexOf('/marketingProduct/page') > -1) debugger
  let url = obj.url.indexOf('{') > -1 ? `\`${obj.url.replace(/{/g, '${')}\`` : `'${obj.url}'`
  // 请求方法
  let method = obj.method
  // 形参 、请求体
  let arg = ''
  let body = ''
  let prefix = ''
  let isGET = method === 'get'
  // 如果是get请求，形参中增加params,其他，形参中添加data；
  arg += isGET ? 'params' : 'data'
  body = isGET ? 'params' : 'data'

  if (obj.parameters) {
    // 形参
    let path = obj.parameters.filter((item) => item.in === 'path').map((item) => item.name)
    path.length && (prefix = `const { ${path.join(', ')} } = ${body}`)
  }

  return {
    description,
    funName,
    arg,
    url,
    method,
    body,
    prefix
  }
}
const genApiContent = (obj) => {
  const { description, funName, arg, url, method, body, prefix } = dynamicUrlParams(obj)
  return `
// ${description}
export const ${funName} = (${arg})=>{${prefix ? '\n  ' + prefix : ''}
  return request({
    url: ${url},
    method: '${method}',
    ${body}
  })
}
`
}

const writeApiFile = (module, group, force) => {
  const filePath = path.resolve(dir, module, group.description + '.js')

  let content = prepend
  for (let i in group.children) {
    content += `${genApiContent(group.children[i])}`
  }

  fs.writeFileSync(filePath, content, { flag: 'w' })
}

let args = process.argv.slice(2)

const force = args.some((v) => v === '--force')

args = args.filter((v) => !/^--/.test(v))

args.forEach((key) => {
  createApiFiles(key, force)
})
