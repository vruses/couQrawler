import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
  },
  preload: {
    plugins: [
      externalizeDepsPlugin(),
      viteStaticCopy({
        // 将web包的产物复制到out/renderer
        targets: [
          {
            src: '../web/dist/*',
            dest: '../renderer',
          },
        ],
      }),
    ],
  },
})
