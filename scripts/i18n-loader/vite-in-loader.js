import webpackInLoader from './webpack-in-loader'
import MagicString from 'magic-string'

import path from 'path'
import { fileURLToPath, URL } from 'node:url'

console.log(webpackInLoader)

export default () => {
  return {
    name: 'vite:i18n-plugin',
    enforce: 'pre',
    async transform(code, id) {
      id = id || ''
      if (id.indexOf('node_modules') > -1) {
        return null
      }
      // if (
      //   id.indexOf(fileURLToPath(new URL('./src/view', import.meta.url))) > -1 ||
      //   /\.vue$/.test(id)
      // ) {
      let str
      try {
        const transCode = await webpackInLoader.call(
          {
            resourcePath: id,
            query: {
              localeFile: path.join(process.cwd(), './src/i18n/zh.js')
            }
          },
          code
        )
        // str = () => new MagicString(transCode)
        str = transCode
      } catch (e) {
        console.log(id, e)
        return null
      }
      return str
      // return {
      //   map: str().generateMap(),
      //   code: str().toString()
      // }
      // }
      // return null
    }
  }
}
