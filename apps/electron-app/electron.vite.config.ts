import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'
export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()]
  },
  preload: {
    plugins: [
      externalizeDepsPlugin(),
      viteStaticCopy({
        targets: [
          {
            src: '../web/dist/*',
            dest: '../renderer'
          }
        ]
      })
    ]
  }
  // renderer: {
  //   plugins: [
  //     viteStaticCopy({
  //       targets: [
  //         {
  //           src: '../web/dist/*',
  //           dest: './out/renderer'
  //         }
  //       ]
  //     })
  //   ]
  //   // build: {
  //   //   rollupOptions: {
  //   //     input: resolve('../web/dist/index.html')
  //   //   }
  //   // },
  //   // resolve: {
  //   //   // alias: {
  //   //   //   '@': resolve('../web/src')
  //   //   // }
  //   // }
  // }
})
