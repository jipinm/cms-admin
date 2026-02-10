import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import commonjs from 'vite-plugin-commonjs'

import Components from 'unplugin-vue-components/vite'
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers'
import qiankun from 'vite-plugin-qiankun'
import AutoImport from 'unplugin-auto-import/vite'
import less from 'less'
// import viteInLoader from './scripts/i18n-loader/vite-in-loader'

import viteI18nPlugin from '@wanxiang/vite-plugin-auto-zh-context-i18n'

// eslint-disable-next-line no-undef
export const r = (...args) => resolve(__dirname, '.', ...args)

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const envConfig = loadEnv(mode, './')

  return {
    base: '/',
    // publicDir: './src/assets',
    server: {
      host: true,
      open: true,
      port: parseInt(envConfig.VITE_PORT),
      proxy: {
        // '/api/local': {
        //   target: envConfig.VITE_API_LOCAL_BASEURL,
        //   ws: false,
        //   changeOrigin: true,
        //   secure: false,
        //   rewrite: (path) => path.replace(/^\/api\/local/, ''),
        // },
        // 10.4.13.248:31866
        '/api': {
          target: envConfig.VITE_API_BASEURL,
          ws: false,
          changeOrigin: true,
          secure: false,
          // rewrite: (path) => path.replace(/^\/api/, ''),
          configure: (proxy, options) => {
            proxy.on('proxyReq', function (proxyReq, req, res, options) {
              const headers = proxyReq.getHeaders()
              // proxyReq.cookie
              if (envConfig.VITE_DEV_TOKEN) {
                let cookie_like = headers.cookie?.replace(';', '&') ?? ''
                cookie_like = cookie_like.replace(/\s/g, '')
                const usp = new URLSearchParams(cookie_like)
                usp.delete('token')
                usp.set('token', envConfig.VITE_DEV_TOKEN)
                proxyReq.setHeader('Cookie', usp.toString().replace(/&/g, '; '))
                if (headers.skiptoken != 'true') {
                  proxyReq.setHeader('Authorization', `Bearer ${envConfig.VITE_DEV_TOKEN}`)
                }
              }
              if (envConfig.VITE_DEV_VERSION) {
                proxyReq.setHeader('VERSION', envConfig.VITE_DEV_VERSION)
              }
              if (envConfig.VITE_DEV_TENANTID) {
                proxyReq.setHeader('TENANT-ID', envConfig.VITE_DEV_TENANTID)
              }
              if (envConfig.VITE_DEV_TENANTCODE) {
                proxyReq.setHeader('TENANT-CODE', envConfig.VITE_DEV_TENANTCODE)
              }
              // console.log(proxyReq.getHeaders())
            })
          }
        },
      },
      historyApiFallback: true
    },
    plugins: [
      vue(),
      commonjs({
        filter(filePath) {
          return filePath.includes('i18n')
        }
      }),
      // viteInLoader(),
      viteI18nPlugin({
        filter(code, id) {
          id = id || ''

          const _excludes = [
            'node_modules',
            'src/i18n',
            'src/main',
            'src/router',
            'src/stores/index.js'
          ]

          const _includes = ['node_modules/@wanxiang']

          let ischecked = false
          if (_excludes.every((item) => !id.includes(item))) {
            ischecked = true
          }

          if (_includes.some((item) => id.includes(item))) {
            ischecked = true
          }

          if (!ischecked) {
            return false
          }

          return code
        },
        replaceAll: false,
        localeFile: './src/i18n/zh.json'
      }),
      // 组件按需引入
      Components({
        resolvers: [
          AntDesignVueResolver({
            importStyle: false // css in js
          })
        ],
        directoryAsNamespace: true
      }),
      qiankun('platform', {
        useDevMode: true,
        prefetch: true,
        loadMicroAppTimeoutMs: 60000 // 设置更长的加载超时时间
      }),
      // vue3自动引入
      AutoImport({
        include: [
          /\.[tj]sx?$/, // .ts, .tsx, .js, .jsx
          /\.vue$/,
          /\.vue\?vue/ // .vue
        ],
        imports: ['vue', 'vue-router'],
        dts: r('src/auto-imports.d.ts'),
        eslintrc: {
          enabled: true
        }
      })
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        'vue-i18n': 'vue-i18n/dist/vue-i18n.cjs.js',
        cheryUI: fileURLToPath(new URL('./libs/ant-design-vue', import.meta.url))
        // '@wanxiang/layout-ant': fileURLToPath(new URL('./libs/chery-layout', import.meta.url))
      },
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue']
    },
    // 解决警告You are running the esm-bundler build of vue-i18n.
    define: {
      __VUE_I18N_FULL_INSTALL__: true,
      __VUE_I18N_LEGACY_API__: true,
      __VUE_I18N_PROD_DEVTOOLS__: true,
      __NEXT_NAME__: JSON.stringify(process.env.VITE_STORY_KEY)
    },
    // 打包相关配置
    css: {
      preprocessorOptions: {
        less: {
          // modifyVars: {
          //   hack: `true; @import (reference) "${r('src/assets/style/variables.less')}";`
          // },
          javascriptEnabled: true
        }
      }
    },
    build: {
      // sourcemap: true,
      manifest: true,
      brotliSize: false,
      rollupOptions: {
        input: 'index.html',
        output: {
          // 静态资源打包做处理
          chunkFileNames: `assets/js/[name]-[hash].js`,
          entryFileNames: `assets/js/[name]-[hash].js`,
          assetFileNames: `assets/[ext]/[name]-[hash].[ext]`,
          manualChunks: {
            'ant-design-vue': ['ant-design-vue'],
            vue: ['vue', 'vue-router', 'vue-i18n']
          }
        },
        maxParallelFileOps: 10
      },
      esbuild: {
        // 在这里设置你的 esbuild 选项
        minify: true, // 开启压缩
        target: 'esnext', // 设置 JavaScript 目标环境
        drop: ['console', 'debugger']
      },

      chunkSizeWarningLimit: 1000
    },
    // 优化依赖预构建
    optimizeDeps: {
      include: ['@ant-design/icons-vue'],
      // 限制并发预构建的依赖数量
      force: false
    }
  }
})
