const fs = require('fs');
const path = require('path');
const pkg = require('../package.json');

// 要注入版本信息的文件路径
const targetFile = path.resolve(__dirname, '../version.js');

// 要写入的内容
const content = `export const VERSION = '${pkg.version}';`;

// 写入文件
fs.writeFileSync(targetFile, content, 'utf-8');
console.log(`Version ${pkg.version} injected into ${targetFile}`);