import { theme } from 'ant-design-vue'
const { defaultAlgorithm, defaultSeed } = theme
const mapToken = defaultAlgorithm(defaultSeed)

const themeVar = {}
;[
  'colorBorder',

  'colorBorderSecondary',
  'colorPrimaryBg',
  'colorPrimaryBorder',
  'colorPrimaryBgHover',
  'tableHeaderBg'
].forEach((key) => {
  themeVar[key] = mapToken[key]
})

const themeStr = Object.keys(themeVar)
  .map((key) => {
    const _key = key.replace(/([A-Z])/g, (_) => {
      return '-' + _.toLowerCase()
    })
    return `--${_key}:${mapToken[key]}`
  })
  .join(';')

export const useTheme = () => {
  return {
    theme: themeStr
  }
}
