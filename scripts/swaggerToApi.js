const { generateService } = require('@umijs/openapi')
const path = require('path')
const fs = require('fs')
const axios = require('axios')
const childProcess = require('child_process')

const tsconfig = `{
  "compilerOptions": {
    "target": "esnext",
    "module": "esnext",
    "outDir": "./",
    "strict": true,
    "esModuleInterop": true,
    "sourceMap": false,
    "removeComments": false  // 关键：设置为 false 以保留注释
  },
  "include": ["./**/*"],
  "exclude": ["node_modules"]
}`

const apiDocs = [
  {
    docUrl: 'http://10.2.5.133:32226/marketing/v3/api-docs', // swagger-ui中的docs地址
    dirName: 'marketing' // scripts/api/下的目录名称
  }
  // {
  //   docUrl: 'http://10.2.5.133:32226/admin/v3/api-docs', // swagger-ui中的docs地址
  //   dirName: 'admin' // scripts/api/下的目录名称
  // }
]

const tempPath = path.join(__dirname, './api')

const generateApi = async ({ schemaPath, projectName }) => {
  // 社区中心表生成接口请求代码
  const apiTags = (await axios.get(schemaPath)).data.tags
  await generateService({
    schemaPath,
    serversPath: tempPath,
    projectName,
    apiPrefix: `"/${projectName}"`,
    requestImportStatement: "import request from '@/utils/request';",
    namespace: `${projectName.toUpperCase()}_API`,
    hook: {
      customFileNames: ({ tags }) => {
        const fileNames = [apiTags.find((item) => item.name === tags[0])?.description ?? tags[0]]
        return fileNames
      }
    }
  })

  const targetPath = path.join(tempPath, projectName)

  fs.writeFileSync(path.join(targetPath, 'tsconfig.json'), tsconfig)
  console.log(`tsc --project ${targetPath}`)
  try {
    let res = childProcess.execSync(`npx tsc --project ${targetPath}`)
  } catch (e) {
    /* empty */
  }
  const files = fs.readdirSync(targetPath)
  files.forEach((file) => {
    if (file.endsWith('.ts') || file.endsWith('.json')) {
      fs.unlinkSync(path.join(targetPath, file))
    }
  })
}

const main = async () => {
  apiDocs.map(async ({ docUrl, dirName }) => {
    await generateApi({
      schemaPath: docUrl,
      projectName: dirName
    })
    const targetPath = path.join(tempPath, dirName)
    console.log(`生成成功，文件临时保存在${targetPath}下`)
  })
}

main()
