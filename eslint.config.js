// eslint.config.js
// import globals from "globals"
// import pluginJs from "@eslint/js"
// import pluginVue from "eslint-plugin-vue"
// import commpnParser from 'vue-eslint-parser'
// import diy from './eslint-plugin-diy.js'
// import prettier from 'eslint-plugin-prettier'
const globals = require('globals')
const pluginJs = require('@eslint/js')
const pluginVue = require('eslint-plugin-vue')
const commpnParser = require('vue-eslint-parser')
const diy = require('./eslint-plugin-diy.js')
const prettier = require('eslint-plugin-prettier')
const autoImportConfig = require('./.eslintrc-auto-import.json')

module.exports = [
  {
    files: ["**/*.{js,mjs,cjs,vue}"],
    languageOptions: {
      globals: {
        ...autoImportConfig.globals
      }
    }
  },
  {
    ignores: [
      '**/*.config.js',
      'dist/**',
      'node_modules/**',
      '!**/eslint.config.js',
    ],
    languageOptions: {
      // 1.11 定义可用的全局变量
      globals: globals.browser,
      // 1.12 扩展
      // ecmaVersion: "latest",
      // sourceType: "module",
      parser: commpnParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        // parser: '@typescript-eslint/parser',
        jsxPragma: 'React',
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
  },
  {languageOptions: { globals: globals.browser }},
  pluginJs.configs.recommended,
  ...pluginVue.configs["flat/essential"],
  {
    ignores: [
      '**/*.config.js',
      'dist/**',
      'node_modules/**',
      '!**/eslint.config.js',
    ],
    plugins: {
      diy,
      prettier
    },
    rules: {
      // 开启这条规则后，会将prettier的校验规则传递给eslint，这样eslint就可以按照prettier的方式来进行代码格式的校验
      // 'prettier/prettier': 'error',
      // eslint（https://eslint.bootcss.com/docs/rules/）
      // 组件命名可不为多单词
      'vue/multi-word-component-names': 'off',
      'no-var': 'warn', // 要求使用 let 或 const 而不是 var
      'no-multiple-empty-lines': ['warn', { max: 1 }], // 不允许多个空行
      'no-unexpected-multiline': 'warn', // 禁止空余的多行
      'no-useless-escape': 'off', // 禁止不必要的转义字符
      'no-unused-vars': 'warn', // 未使用变量改为警告
      'camelcase': ['warn', {
        'properties': 'always'
      }], // 强制使用驼峰命名，对于下划线命名会报错
      'new-cap': ['warn', {}], // 配置所有使用new的方法以大写字母开头
      'diy/class-name-casing': 'warn', // 自定义配置，可以检查类名是否为大驼峰
      'diy/const-name-casing': 'warn', // 检查常量是否大驼峰
      'diy/lower-camel-casing': 'warn', // 检查变量是否小驼峰
      "key-spacing": ["warn", { "beforeColon": false, "afterColon": true }], // 要求在键和冒号之间不使用空格，在冒号和值之间使用一个空格。
      // "space-before-function-paren": ["error", "never"], // 要求在函数名和括号之间不使用空格
      "space-infix-ops": "warn", // 要求在操作符周围使用空格
      "space-unary-ops": ["warn", { "words": true, "nonwords": false }], // 控制一元操作符周围的空格
 
      'vue/prop-name-casing': ['warn', 'camelCase'], // vue的props为小驼峰
      // "indent": ["error", 2], // 缩进空格数为2
    },
    
  },
  {
    ignores: [
      '**/*.config.js',
      'dist/**',
      'node_modules/**',
      '**/*.prettierrc.js',
      '**/*.vue',
    ],
    plugins: {
      diy
    },
    rules: {
      'diy/lower-camel-case-filenames': 'warn', // 文件命名遵守小驼峰
    }
  },
  {
    files: [
      '**/*.vue'
    ],
    plugins: {
      diy
    },
    rules: {
      'diy/upper-camel-case-vue': 'warn', // vue文件命名遵守大驼峰
    }
  }
]