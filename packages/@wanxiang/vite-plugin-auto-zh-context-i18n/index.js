/* eslint-disable */
const autoZhContextI18n = require('./auto-zh-context-i18n')

const path = require('path')

module.exports = (options) => {
  return {
    name: 'vite:i18n-plugin',
    enforce: 'pre',
    async transform(code, id) {
      const filter = options.filter || (() => code)

      const _code = await filter(code, id)
      if (!_code) {
        return null
      }

      try {
        const result = await autoZhContextI18n.call(
          {
            resourcePath: id,
            query: {
              localeFile: path.join(process.cwd(), options.localeFile || './src/i18n/zh.json'),
              replaceAll: !!options.replaceAll
            }
          },
          _code
        )
        return result
      } catch (e) {
        console.log(id, e)
        return null
      }
    }
  }
}
