import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// 获取当前文件的目录
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// 读取 package.json
const pkg = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../package.json'), 'utf-8'));

// 要注入版本信息的文件路径
const targetFile = path.resolve(__dirname, '../src/version.js');

// 要写入的内容
const content = `export const VERSION = '${pkg.version}';\n`;

// 写入文件
fs.writeFileSync(targetFile, content, 'utf-8');
console.log(`Version ${pkg.version} injected into ${targetFile}`);