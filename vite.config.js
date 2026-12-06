import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// 默认：多文件构建（Cloudflare Pages / GitHub Pages 用，首屏更轻、图片可单独缓存）
// 需要单文件版（豆包 html 发布用）：SINGLEFILE=1 npm run build
const single = process.env.SINGLEFILE === '1'

// Cloudflare Pages 走根路径；GitHub Pages 是 /仓库名/ 子路径，用 BASE_PATH 覆盖
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: single ? [react(), viteSingleFile()] : [react()],
  build: single
    ? {
        assetsInlineLimit: 100000000,
        cssCodeSplit: false,
        target: 'es2019',
        rollupOptions: {
          output: { inlineDynamicImports: true }
        }
      }
    : {
        target: 'es2019',
        assetsInlineLimit: 4096
      }
})
