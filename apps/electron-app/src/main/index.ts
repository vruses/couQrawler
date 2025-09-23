import { fork } from 'node:child_process'
import path, { join } from 'node:path'
import process, { env } from 'node:process'
import { electronApp, is, optimizer } from '@electron-toolkit/utils'
import { app, BrowserWindow, shell } from 'electron'
import icon from '../../resources/icon.png?asset'

let serverProcess: any
function createWindow(): void {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.mjs'),
      sandbox: false,
    },
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  // if (is.dev && process.env.ELECTRON_RENDERER_URL) {
  if (is.dev) {
    mainWindow.loadURL(import.meta.env.MAIN_VITE_RENDERER_URL)
    mainWindow.webContents.openDevTools()
  }
  else {
    // 启动本地服务，相对于打包后app.asar/out/main目录
    serverProcess = fork(path.resolve(__dirname, '../renderer/', import.meta.env.MAIN_VITE_RESOURCE_ENTRY), [], {
      env: {
        ...env,
        // 自定义服务端口
        PORT: '7001',
      },
    })

    serverProcess.on('error', (err) => {
      console.error('Server 启动失败:', err)
    })
    setTimeout(() => {
      mainWindow.loadURL(import.meta.env.MAIN_VITE_RENDERER_URL)
      mainWindow.webContents.openDevTools()
    }, 1000)
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  createWindow()

  app.on('activate', () => {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0)
      createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    if (serverProcess)
      serverProcess.kill()
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
