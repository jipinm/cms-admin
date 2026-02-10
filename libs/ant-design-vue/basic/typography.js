// import { h } from 'vue'

// const Typography = h('div', 'Typography')
// const TypographyTitle = h('div', 'TypographyTitle')
// const TypographyParagraph = h('div', 'TypographyParagraph')
// const TypographyText = h('div', 'TypographyText')
// const TypographyLink = h('div', 'TypographyLink')

import {
  Typography as ATypography,
  TypographyTitle as ATypographyTitle,
  TypographyParagraph as ATypographyParagraph,
  TypographyText as ATypographyText,
  TypographyLink as ATypographyLink
} from 'ant-design-vue'

const Typography = { ...ATypography, name: 'Typography' }
const TypographyTitle = { ...ATypographyTitle, name: 'TypographyTitle' }
const TypographyParagraph = { ...ATypographyParagraph, name: 'TypographyParagraph' }
const TypographyText = { ...ATypographyText, name: 'TypographyText' }
const TypographyLink = { ...ATypographyLink, name: 'TypographyLink' }

export default Typography

export { TypographyTitle, TypographyParagraph, TypographyText, TypographyLink }
