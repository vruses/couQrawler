import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  // 相对路径方便electron打包
  // 服务托管请设置根路径
  base:'./',
  plugins: [vue()],
  server:{
    port:7001
  }
})
