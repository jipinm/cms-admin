// vite.config.js
import { fileURLToPath, URL } from "node:url";
import { defineConfig, loadEnv } from "file:///F:/web-dealer-new/node_modules/vite/dist/node/index.js";
import vue from "file:///F:/web-dealer-new/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import { resolve } from "path";
import Components from "file:///F:/web-dealer-new/node_modules/unplugin-vue-components/dist/vite.js";
import { AntDesignVueResolver } from "file:///F:/web-dealer-new/node_modules/unplugin-vue-components/dist/resolvers.js";
import qiankun from "file:///F:/web-dealer-new/node_modules/vite-plugin-qiankun/dist/index.js";
import AutoImport from "file:///F:/web-dealer-new/node_modules/unplugin-auto-import/dist/vite.js";
var __vite_injected_original_dirname = "F:\\web-dealer-new";
var __vite_injected_original_import_meta_url = "file:///F:/web-dealer-new/vite.config.js";
var r = (...args) => resolve(__vite_injected_original_dirname, ".", ...args);
var vite_config_default = defineConfig(({ mode }) => {
  const envConfig = loadEnv(mode, "./");
  return {
    base: "/",
    // publicDir: './src/assets',
    server: {
      host: true,
      port: parseInt(envConfig.VITE_PORT),
      proxy: {
        // 10.4.13.248:31866
        "/api": {
          target: envConfig.VITE_API_BASEURL,
          ws: false,
          changeOrigin: true,
          secure: false,
          // rewrite: (path) => path.replace(/^\/api/, ''),
          configure: (proxy, options) => {
            proxy.on("proxyReq", function(proxyReq, req, res, options2) {
              const headers = proxyReq.getHeaders();
              if (envConfig.VITE_DEV_TOKEN) {
                let cookie_like = headers.cookie?.replace(";", "&") ?? "";
                cookie_like = cookie_like.replace(/\s/g, "");
                const usp = new URLSearchParams(cookie_like);
                usp.delete("token");
                usp.set("token", envConfig.VITE_DEV_TOKEN);
                proxyReq.setHeader("Cookie", usp.toString().replace(/&/g, "; "));
                if (headers.skiptoken != "true") {
                  proxyReq.setHeader("Authorization", `Bearer ${envConfig.VITE_DEV_TOKEN}`);
                }
              }
              if (envConfig.VITE_DEV_VERSION) {
                proxyReq.setHeader("VERSION", envConfig.VITE_DEV_VERSION);
              }
              if (envConfig.VITE_DEV_TENANTID) {
                proxyReq.setHeader("TENANT-ID", envConfig.VITE_DEV_TENANTID);
              }
              if (envConfig.VITE_DEV_TENANTCODE) {
                proxyReq.setHeader("TENANT-CODE", envConfig.VITE_DEV_TENANTCODE);
              }
            });
          }
        }
      },
      historyApiFallback: true
    },
    plugins: [
      vue(),
      // 组件按需引入
      Components({
        resolvers: [
          AntDesignVueResolver({
            importStyle: false
            // css in js
          })
        ],
        directoryAsNamespace: true
      }),
      qiankun("dms", {
        useDevMode: true
      }),
      // vue3自动引入
      AutoImport({
        include: [
          /\.[tj]sx?$/,
          // .ts, .tsx, .js, .jsx
          /\.vue$/,
          /\.vue\?vue/
          // .vue
        ],
        imports: ["vue", "vue-router"],
        dts: r("src/auto-imports.d.ts"),
        eslintrc: {
          enabled: true
        }
      })
    ],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", __vite_injected_original_import_meta_url))
      },
      extensions: [".mjs", ".js", ".ts", ".jsx", ".tsx", ".json", ".vue"]
    },
    // 解决警告You are running the esm-bundler build of vue-i18n.
    define: {
      __VUE_I18N_FULL_INSTALL__: true,
      __VUE_I18N_LEGACY_API__: true,
      __VUE_I18N_PROD_DEVTOOLS__: true,
      __NEXT_NAME__: JSON.stringify(process.env.npm_package_name)
    },
    // 打包相关配置
    build: {
      // sourcemap: true,
      manifest: true,
      brotliSize: false,
      rollupOptions: {
        input: "index.html",
        output: {
          // 静态资源打包做处理
          chunkFileNames: `assets/js/[name]-[hash].js`,
          entryFileNames: `assets/js/[name]-[hash].js`,
          assetFileNames: `assets/[ext]/[name]-[hash].[ext]`,
          manualChunks: {
            "ant-design-vue": ["ant-design-vue"],
            vue: ["vue", "vue-router", "vue-i18n"]
          }
        }
      },
      chunkSizeWarningLimit: 1e3
    }
  };
});
export {
  vite_config_default as default,
  r
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJGOlxcXFx3ZWItZGVhbGVyLW5ld1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiRjpcXFxcd2ViLWRlYWxlci1uZXdcXFxcdml0ZS5jb25maWcuanNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0Y6L3dlYi1kZWFsZXItbmV3L3ZpdGUuY29uZmlnLmpzXCI7aW1wb3J0IHsgZmlsZVVSTFRvUGF0aCwgVVJMIH0gZnJvbSAnbm9kZTp1cmwnXHJcblxyXG5pbXBvcnQgeyBkZWZpbmVDb25maWcsIGxvYWRFbnYgfSBmcm9tICd2aXRlJ1xyXG5pbXBvcnQgdnVlIGZyb20gJ0B2aXRlanMvcGx1Z2luLXZ1ZSdcclxuaW1wb3J0IHsgcmVzb2x2ZSB9IGZyb20gJ3BhdGgnXHJcblxyXG5pbXBvcnQgQ29tcG9uZW50cyBmcm9tICd1bnBsdWdpbi12dWUtY29tcG9uZW50cy92aXRlJ1xyXG5pbXBvcnQgeyBBbnREZXNpZ25WdWVSZXNvbHZlciB9IGZyb20gJ3VucGx1Z2luLXZ1ZS1jb21wb25lbnRzL3Jlc29sdmVycydcclxuaW1wb3J0IHFpYW5rdW4gZnJvbSAndml0ZS1wbHVnaW4tcWlhbmt1bidcclxuaW1wb3J0IEF1dG9JbXBvcnQgZnJvbSAndW5wbHVnaW4tYXV0by1pbXBvcnQvdml0ZSdcclxuXHJcbi8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby11bmRlZlxyXG5leHBvcnQgY29uc3QgciA9ICguLi5hcmdzKSA9PiByZXNvbHZlKF9fZGlybmFtZSwgJy4nLCAuLi5hcmdzKVxyXG5cclxuLy8gaHR0cHM6Ly92aXRlanMuZGV2L2NvbmZpZy9cclxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKCh7IG1vZGUgfSkgPT4ge1xyXG4gIGNvbnN0IGVudkNvbmZpZyA9IGxvYWRFbnYobW9kZSwgJy4vJylcclxuXHJcbiAgcmV0dXJuIHtcclxuICAgIGJhc2U6ICcvJyxcclxuICAgIC8vIHB1YmxpY0RpcjogJy4vc3JjL2Fzc2V0cycsXHJcbiAgICBzZXJ2ZXI6IHtcclxuICAgICAgaG9zdDogdHJ1ZSxcclxuICAgICAgcG9ydDogcGFyc2VJbnQoZW52Q29uZmlnLlZJVEVfUE9SVCksXHJcbiAgICAgIHByb3h5OiB7XHJcbiAgICAgICAgLy8gMTAuNC4xMy4yNDg6MzE4NjZcclxuICAgICAgICAnL2FwaSc6IHtcclxuICAgICAgICAgIHRhcmdldDogZW52Q29uZmlnLlZJVEVfQVBJX0JBU0VVUkwsXHJcbiAgICAgICAgICB3czogZmFsc2UsXHJcbiAgICAgICAgICBjaGFuZ2VPcmlnaW46IHRydWUsXHJcbiAgICAgICAgICBzZWN1cmU6IGZhbHNlLFxyXG4gICAgICAgICAgLy8gcmV3cml0ZTogKHBhdGgpID0+IHBhdGgucmVwbGFjZSgvXlxcL2FwaS8sICcnKSxcclxuICAgICAgICAgIGNvbmZpZ3VyZTogKHByb3h5LCBvcHRpb25zKSA9PiB7XHJcbiAgICAgICAgICAgIHByb3h5Lm9uKCdwcm94eVJlcScsIGZ1bmN0aW9uIChwcm94eVJlcSwgcmVxLCByZXMsIG9wdGlvbnMpIHtcclxuICAgICAgICAgICAgICBjb25zdCBoZWFkZXJzID0gcHJveHlSZXEuZ2V0SGVhZGVycygpXHJcbiAgICAgICAgICAgICAgLy8gcHJveHlSZXEuY29va2llXHJcbiAgICAgICAgICAgICAgaWYgKGVudkNvbmZpZy5WSVRFX0RFVl9UT0tFTikge1xyXG4gICAgICAgICAgICAgICAgbGV0IGNvb2tpZV9saWtlID0gaGVhZGVycy5jb29raWU/LnJlcGxhY2UoJzsnLCAnJicpID8/ICcnXHJcbiAgICAgICAgICAgICAgICBjb29raWVfbGlrZSA9IGNvb2tpZV9saWtlLnJlcGxhY2UoL1xccy9nLCAnJylcclxuICAgICAgICAgICAgICAgIGNvbnN0IHVzcCA9IG5ldyBVUkxTZWFyY2hQYXJhbXMoY29va2llX2xpa2UpXHJcbiAgICAgICAgICAgICAgICB1c3AuZGVsZXRlKCd0b2tlbicpXHJcbiAgICAgICAgICAgICAgICB1c3Auc2V0KCd0b2tlbicsIGVudkNvbmZpZy5WSVRFX0RFVl9UT0tFTilcclxuICAgICAgICAgICAgICAgIHByb3h5UmVxLnNldEhlYWRlcignQ29va2llJywgdXNwLnRvU3RyaW5nKCkucmVwbGFjZSgvJi9nLCAnOyAnKSlcclxuICAgICAgICAgICAgICAgIGlmIChoZWFkZXJzLnNraXB0b2tlbiAhPSAndHJ1ZScpIHtcclxuICAgICAgICAgICAgICAgICAgcHJveHlSZXEuc2V0SGVhZGVyKCdBdXRob3JpemF0aW9uJywgYEJlYXJlciAke2VudkNvbmZpZy5WSVRFX0RFVl9UT0tFTn1gKVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICBpZiAoZW52Q29uZmlnLlZJVEVfREVWX1ZFUlNJT04pIHtcclxuICAgICAgICAgICAgICAgIHByb3h5UmVxLnNldEhlYWRlcignVkVSU0lPTicsIGVudkNvbmZpZy5WSVRFX0RFVl9WRVJTSU9OKVxyXG4gICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICBpZiAoZW52Q29uZmlnLlZJVEVfREVWX1RFTkFOVElEKSB7XHJcbiAgICAgICAgICAgICAgICBwcm94eVJlcS5zZXRIZWFkZXIoJ1RFTkFOVC1JRCcsIGVudkNvbmZpZy5WSVRFX0RFVl9URU5BTlRJRClcclxuICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgaWYgKGVudkNvbmZpZy5WSVRFX0RFVl9URU5BTlRDT0RFKSB7XHJcbiAgICAgICAgICAgICAgICBwcm94eVJlcS5zZXRIZWFkZXIoJ1RFTkFOVC1DT0RFJywgZW52Q29uZmlnLlZJVEVfREVWX1RFTkFOVENPREUpXHJcbiAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKHByb3h5UmVxLmdldEhlYWRlcnMoKSlcclxuICAgICAgICAgICAgfSlcclxuICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgIH0sXHJcbiAgICAgIGhpc3RvcnlBcGlGYWxsYmFjazogdHJ1ZVxyXG4gICAgfSxcclxuICAgIHBsdWdpbnM6IFtcclxuICAgICAgdnVlKCksXHJcbiAgICAgIC8vIFx1N0VDNFx1NEVGNlx1NjMwOVx1OTcwMFx1NUYxNVx1NTE2NVxyXG4gICAgICBDb21wb25lbnRzKHtcclxuICAgICAgICByZXNvbHZlcnM6IFtcclxuICAgICAgICAgIEFudERlc2lnblZ1ZVJlc29sdmVyKHtcclxuICAgICAgICAgICAgaW1wb3J0U3R5bGU6IGZhbHNlIC8vIGNzcyBpbiBqc1xyXG4gICAgICAgICAgfSlcclxuICAgICAgICBdLFxyXG4gICAgICAgIGRpcmVjdG9yeUFzTmFtZXNwYWNlOiB0cnVlLFxyXG4gICAgICB9KSxcclxuICAgICAgcWlhbmt1bignZG1zJywge1xyXG4gICAgICAgIHVzZURldk1vZGU6IHRydWVcclxuICAgICAgfSksXHJcbiAgICAgIC8vIHZ1ZTNcdTgxRUFcdTUyQThcdTVGMTVcdTUxNjVcclxuICAgICAgQXV0b0ltcG9ydCh7XHJcbiAgICAgICAgaW5jbHVkZTogW1xyXG4gICAgICAgICAgL1xcLlt0al1zeD8kLywgLy8gLnRzLCAudHN4LCAuanMsIC5qc3hcclxuICAgICAgICAgIC9cXC52dWUkLyxcclxuICAgICAgICAgIC9cXC52dWVcXD92dWUvLCAvLyAudnVlXHJcbiAgICAgICAgXSxcclxuICAgICAgICBpbXBvcnRzOiBbJ3Z1ZScsICd2dWUtcm91dGVyJ10sXHJcbiAgICAgICAgZHRzOiByKCdzcmMvYXV0by1pbXBvcnRzLmQudHMnKSxcclxuICAgICAgICBlc2xpbnRyYzoge1xyXG4gICAgICAgICAgZW5hYmxlZDogdHJ1ZVxyXG4gICAgICAgIH1cclxuICAgICAgfSlcclxuICAgIF0sXHJcbiAgICByZXNvbHZlOiB7XHJcbiAgICAgIGFsaWFzOiB7XHJcbiAgICAgICAgJ0AnOiBmaWxlVVJMVG9QYXRoKG5ldyBVUkwoJy4vc3JjJywgaW1wb3J0Lm1ldGEudXJsKSlcclxuICAgICAgfSxcclxuICAgICAgZXh0ZW5zaW9uczogWycubWpzJywgJy5qcycsICcudHMnLCAnLmpzeCcsICcudHN4JywgJy5qc29uJywgJy52dWUnXVxyXG4gICAgfSxcclxuICAgIC8vIFx1ODlFM1x1NTFCM1x1OEI2Nlx1NTQ0QVlvdSBhcmUgcnVubmluZyB0aGUgZXNtLWJ1bmRsZXIgYnVpbGQgb2YgdnVlLWkxOG4uXHJcbiAgICBkZWZpbmU6IHtcclxuICAgICAgX19WVUVfSTE4Tl9GVUxMX0lOU1RBTExfXzogdHJ1ZSxcclxuICAgICAgX19WVUVfSTE4Tl9MRUdBQ1lfQVBJX186IHRydWUsXHJcbiAgICAgIF9fVlVFX0kxOE5fUFJPRF9ERVZUT09MU19fOiB0cnVlLFxyXG4gICAgICBfX05FWFRfTkFNRV9fOiBKU09OLnN0cmluZ2lmeShwcm9jZXNzLmVudi5ucG1fcGFja2FnZV9uYW1lKVxyXG4gICAgfSxcclxuICAgIC8vIFx1NjI1M1x1NTMwNVx1NzZGOFx1NTE3M1x1OTE0RFx1N0Y2RVxyXG4gICAgYnVpbGQ6IHtcclxuICAgICAgLy8gc291cmNlbWFwOiB0cnVlLFxyXG4gICAgICBtYW5pZmVzdDogdHJ1ZSxcclxuICAgICAgYnJvdGxpU2l6ZTogZmFsc2UsXHJcbiAgICAgIHJvbGx1cE9wdGlvbnM6IHtcclxuICAgICAgICBpbnB1dDogJ2luZGV4Lmh0bWwnLFxyXG4gICAgICAgIG91dHB1dDoge1xyXG4gICAgICAgICAgLy8gXHU5NzU5XHU2MDAxXHU4RDQ0XHU2RTkwXHU2MjUzXHU1MzA1XHU1MDVBXHU1OTA0XHU3NDA2XHJcbiAgICAgICAgICBjaHVua0ZpbGVOYW1lczogYGFzc2V0cy9qcy9bbmFtZV0tW2hhc2hdLmpzYCxcclxuICAgICAgICAgIGVudHJ5RmlsZU5hbWVzOiBgYXNzZXRzL2pzL1tuYW1lXS1baGFzaF0uanNgLFxyXG4gICAgICAgICAgYXNzZXRGaWxlTmFtZXM6IGBhc3NldHMvW2V4dF0vW25hbWVdLVtoYXNoXS5bZXh0XWAsXHJcbiAgICAgICAgICBtYW51YWxDaHVua3M6IHtcclxuICAgICAgICAgICAgJ2FudC1kZXNpZ24tdnVlJzogWydhbnQtZGVzaWduLXZ1ZSddLFxyXG4gICAgICAgICAgICB2dWU6IFsndnVlJywgJ3Z1ZS1yb3V0ZXInLCAndnVlLWkxOG4nXVxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgfSxcclxuICAgICAgY2h1bmtTaXplV2FybmluZ0xpbWl0OiAxMDAwXHJcbiAgICB9XHJcbiAgfVxyXG59KVxyXG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQXlPLFNBQVMsZUFBZSxXQUFXO0FBRTVRLFNBQVMsY0FBYyxlQUFlO0FBQ3RDLE9BQU8sU0FBUztBQUNoQixTQUFTLGVBQWU7QUFFeEIsT0FBTyxnQkFBZ0I7QUFDdkIsU0FBUyw0QkFBNEI7QUFDckMsT0FBTyxhQUFhO0FBQ3BCLE9BQU8sZ0JBQWdCO0FBVHZCLElBQU0sbUNBQW1DO0FBQW9HLElBQU0sMkNBQTJDO0FBWXZMLElBQU0sSUFBSSxJQUFJLFNBQVMsUUFBUSxrQ0FBVyxLQUFLLEdBQUcsSUFBSTtBQUc3RCxJQUFPLHNCQUFRLGFBQWEsQ0FBQyxFQUFFLEtBQUssTUFBTTtBQUN4QyxRQUFNLFlBQVksUUFBUSxNQUFNLElBQUk7QUFFcEMsU0FBTztBQUFBLElBQ0wsTUFBTTtBQUFBO0FBQUEsSUFFTixRQUFRO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixNQUFNLFNBQVMsVUFBVSxTQUFTO0FBQUEsTUFDbEMsT0FBTztBQUFBO0FBQUEsUUFFTCxRQUFRO0FBQUEsVUFDTixRQUFRLFVBQVU7QUFBQSxVQUNsQixJQUFJO0FBQUEsVUFDSixjQUFjO0FBQUEsVUFDZCxRQUFRO0FBQUE7QUFBQSxVQUVSLFdBQVcsQ0FBQyxPQUFPLFlBQVk7QUFDN0Isa0JBQU0sR0FBRyxZQUFZLFNBQVUsVUFBVSxLQUFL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
