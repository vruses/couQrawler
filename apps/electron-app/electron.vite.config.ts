import { resolve } from 'node:path'
import { defineConfig, externalizeDepsPlugin, loadEnv } from 'electron-vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'

export default defineConfig(({ mode }) => {
  // 手动指定 env 文件的目录为monorepo根目录
  const envDir = resolve(__dirname, '../../')
  // 在配置文件里加载环境变量
  const env = loadEnv(mode, envDir)
  return {
    main: {
      plugins: [externalizeDepsPlugin()],
      envDir,
    },
    preload: {
      plugins: [
        externalizeDepsPlugin(),
        // 应该只在生产模式复制产物
        mode === 'production' && viteStaticCopy({
          // 将web包的产物复制到out/renderer
          targets: [
            {
              // e.g. '../web/.output/*'
              src: env.MAIN_VITE_RESOURCE_PATH,
              dest: '../renderer',
            },
          ],
        }),
      ],
    },
  }
})
