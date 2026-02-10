# 前端本地运行指南

## 项目概述

基于 Vue 3 + Vite + Ant Design Vue 4.x 的微前端架构内容管理系统前端

## 技术栈

- **框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **UI 库**: Ant Design Vue 4.2.4
- **状态管理**: Pinia
- **路由**: Vue Router
- **国际化**: vue-i18n
- **样式**: Less, Tailwind CSS
- **HTTP 客户端**: Axios

## 环境要求

- Node.js >= 16.0.0
- pnpm >= 8.0.0 (推荐)


## 安装依赖

```bash
# 使用 pnpm 安装依赖
pnpm install
```

## 环境配置

### 1. 开发环境配置

创建 `.env.development` 文件：

```env
# 开发环境配置
NODE_ENV=development
VITE_API_BASE_URL=http://localhost:3000
VITE_APP_PORT=8080

```

## 运行命令

### 开发模式

```bash
# 启动开发服务器
pnpm start

# 或者使用开发模式
pnpm dev
```


### 构建项目

```bash
# 开发环境构建
pnpm build:dev

# 测试环境构建
pnpm build:test

# UAT环境构建
pnpm build:uat

# 生产环境构建
pnpm build
```

### 其他命令

```bash
# 预览构建结果

#自动生成国际化文件
pnpm i18n:generate
```

## 项目结构

```
cms_client/
├── src/                    # 源代码
│   ├── api/               # API 接口
│   ├── assets/            # 静态资源
│   ├── components/        # 通用组件
│   ├── layouts/           # 布局组件
│   ├── locales/           # 国际化文件
│   ├── pages/             # 页面组件
│   ├── router/            # 路由配置
│   ├── store/             # 状态管理
│   ├── utils/             # 工具函数
│   └── main.ts           # 入口文件
├── public/                # 公共资源
├── packages/              # 本地依赖包
│   └── @wanxiang/        # @wanxiang 私有包
├── scripts/              # 脚本文件
├── libs/                 # 自定义库
├── .env.*                # 环境配置文件
└── package.json          # 项目配置
```

## 开发注意事项

### 1. 微前端开发

- 确保子应用和主应用端口不冲突
- 使用 qiankun 进行微前端应用注册和加载
- 子应用需要导出 `bootstrap`、`mount`、`unmount` 生命周期钩子

### 2. 国际化开发

- 新增文案需要在 `src/locales` 目录下添加对应的语言文件
- 使用 `pnpm i18n:generate` 自动生成国际化代码

### 3. 本地依赖更新

如果需要更新本地依赖包：

```bash
# 修改 packages/@wanxiang/xxx 下的代码后
# 重新安装依赖以应用更改
pnpm install
```

### 4. 样式开发

- 使用 Less 进行样式开发
- 支持 Tailwind CSS 工具类
- 主题色配置在 `src/styles/theme.less`

## 常见问题

### 1. 端口冲突

如果遇到端口冲突，可以修改 `package.json` 中的启动脚本：

```json
{
  "scripts": {
    "start": "vite --host 0.0.0.0 --port 8081"
  }
}
```

### 2. 依赖安装失败

清除缓存并重新安装：

```bash
# 清除 pnpm 缓存
pnpm store prune

# 删除 node_modules 和 lock 文件
rm -rf node_modules pnpm-lock.yaml

# 重新安装
pnpm install
```

## 联调说明

- 后端服务默认运行在 `http://localhost:3000`
- 确保后端服务正常运行后启动前端
- 跨域问题通过 Vite 代理配置解决，无需手动处理

## 部署说明

- 开发环境：执行 `pnpm build:dev`

构建产物位于 `dist/` 目录，可直接部署到静态服务器。