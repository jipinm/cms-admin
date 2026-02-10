// eslint-plugin-diy.js
// import path from 'path'
const path = require('path')
module.exports = {
  meta: {
    name: "eslint-plugin-diy",
    version: "1.0.0",
  },
  rules: {
    'class-name-casing': {
      create(context) {
        return {
          // 键：类修饰符，值：处理这个node的方法
          'ClassDeclaration': function(node) {
            const className = node.id.name
            const regex = /^([A-Z][a-z]+)+[0-9]*$/ // 正则表达式匹配大驼峰（可以在最后加数字编号）
            if (!regex.test(className)) {
              context.report({
                node: node.id,
                message: `Class name '${className}' should be in PascalCase.`
              })
            }
          }
        }
      }
    },
    'lower-camel-casing': {
      create(context) {
        return {
          // 键：类修饰符，值：处理这个node的方法
          'Identifier': function(node) {
            const parent = node.parent
            // 表示这个VariableDeclaration是变量或函数
            if (parent.type != 'FunctionDeclaration' && parent.type != 'VariableDeclarator') return
            if (parent.type == 'VariableDeclarator' && parent.parent.kind == 'const' && parent.init && parent.init.type == 'Literal') return
            const name = node.name
            const regex = /^[a-z]+([A-Z][a-z0-9]+)*[0-9]*$/ // 正则表达式匹配小驼峰，可以加数字编号
            if (!regex.test(name)) {
              context.report({
                node: node,
                message: `Variable name '${name}' should be in camelCase.` // 不符合规则时的提示信息
                // messageId: 'msg',
                // data: { name }
              })
            }
          }
        }
      }
    },
    'const-name-casing': {
      create(context) {
        return {
          'VariableDeclarator': function(node) {
            // 表示这个VariableDeclaration是常量
            if (node.parent.kind != 'const') return
            // 表示标识符并且是字面量
            // console.log('这是目标node', node)
            if (node.id.type === 'Identifier' && node.init && node.init.type === 'Literal') {
              const name = node.id.name
              const regex = /^_?([A-Z]+_)*([A-Z]+)$/ // 常量最前面可以加一个下划线
              if (!regex.test(name)) {
                context.report({
                  node: node.id,
                  message: `Constant variable name '${name}' should be in UPPER_CASE_WITH_UNDERSCORES.`
                })
              }
            }
          },
        }
      }
    },
    'lower-camel-case-filenames': {
      create(context) {
        return {
          Program: function() {
            const filePath = context.getFilename()
            const filename = path.basename(filePath)
            // const regex = /^[a-z]+([A-Z][a-z0-9]*)*(\.[a-z]+)?$/
            const regex = /^[a-z]+([A-Z][a-z]+)*[0-9]*(\.[a-z]+)?$/ // 正则表达式匹配小驼峰，可以加数字编号
            if (!regex.test(filename)) {
              context.report({
                loc: { start: { line: 1, column: 0 } },
                message: `File name should be in lowerCamelCase, but got ${filename}`
              })
            }
          }
        }
      }
    },
    'upper-camel-case-vue': {
      create(context) {
        return {
          Program: function() {
            const filePath = context.getFilename()
            const filename = path.basename(filePath)
            const regex = /^([A-Z][a-z]+)+[0-9]*\.vue$/ // 大驼峰，最后可以加数字编号
            if (!regex.test(filename)) {
              context.report({
                loc: { start: { line: 1, column: 0 } },
                message: `Vue file name should be in UpperCamelCase, but got ${filename}`
              })
            }
          }
        }
      }
    },
  }
}