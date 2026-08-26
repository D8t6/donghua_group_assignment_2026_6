import { createSSRApp } from 'vue'
import App from './App.vue'
import { setupMock } from './mock'
import { setupStore } from './stores'

// Mock模式：无后端时启用，联调真实后端时注释掉此行
// 读 data/*.json，无需后端即可演示全部功能
setupMock()

export function createApp() {
  const app = createSSRApp(App)
  setupStore(app)
  return { app }
}
