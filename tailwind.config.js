/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    // 扩展 tailwindcss 不建议强制覆盖原有
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--el-color-primary)',
          'light-3': 'var(--vt-c-divider-light-1)',
          'light-5': 'var(--vt-c-divider-light-1)',
          'light-7': 'var(--vt-c-divider-light-2)',
          'light-8': 'var(--vt-c-divider-light-2)',
          'light-9': 'var(--vt-c-divider-light-2)',
          'dark-2': 'var(--vt-c-black)'
        },
        br: 'var(--color-border)',
        'br-light': 'var(--color-border-hover)',
        'br-extra-light': 'var(--vt-c-text-dark-2)',
        'br-dark': 'var(--vt-c-text-dark-2)',
        fill: 'var(--vt-c-text-light-1)',
        'fill-light': 'var(--vt-c-text-light-1)',
        'fill-lighter': 'var(--vt-c-text-light-1)',
        mask: 'var(--color-background)'
      }
    },
    fontFamily: {
      sans: ['PingFang SC', 'Arial', 'Hiragino Sans GB', 'Microsoft YaHei', 'sans-serif']
    },
    boxShadow: {
      DEFAULT: 'var(--vt-c-divider-light-1)',
      light: 'var(--vt-c-divider-light-1)',
      lighter: 'var(--vt-c-divider-light-2)',
      dark: 'var(--vt-c-divider-dark-2)'
    },
    svg: {
      display: 'inline',
      'vertical-align': 'baseline'
    },
    fontSize: {
      xs: 'var(--el-font-size-extra-small)',
      sm: 'var( --el-font-size-small)',
      base: 'var( --el-font-size-base)',
      lg: 'var( --el-font-size-medium)',
      xl: 'var( --el-font-size-large)',
      '2xl': 'var( --el-font-size-extra-large)',
      '3xl': '20px',
      '4xl': '24px',
      '5xl': '28px',
      '6xl': '30px',
      '7xl': '36px',
      '8xl': '48px',
      '9xl': '60px'
    },
    spacing: {
      px: '1px',
      0: '0px',
      0.5: '2px',
      1: '4px',
      1.5: '6px',
      2: '8px',
      2.5: '10px',
      3: '12px',
      3.5: '14px',
      4: '16px',
      5: '20px',
      6: '24px',
      7: '28px',
      8: '32px',
      9: '36px',
      10: '40px',
      11: '44px',
      12: '48px',
      14: '56px',
      16: '64px',
      20: '80px',
      24: '96px',
      28: '112px',
      32: '128px',
      36: '144px',
      40: '160px',
      44: '176px',
      48: '192px',
      52: '208px',
      56: '224px',
      60: '240px',
      64: '256px',
      72: '288px',
      80: '320px',
      96: '384px'
    },
    lineHeight: {
      none: '1',
      tight: '1.25',
      snug: '1.375',
      normal: '1.5',
      relaxed: '1.625',
      loose: '2',
      3: '12px',
      4: '16px',
      5: '20px',
      6: '24px',
      7: '28px',
      8: '32px',
      9: '36px',
      10: '40px'
    }
  }
}
