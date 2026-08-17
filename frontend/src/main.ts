import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import App from './App.vue'
import router from './router'
import './styles/global.scss'

// 在开发环境下优先启用 Mock 适配器（在 mount 之前，避免竞态）
async function bootstrap() {
  console.log('[App] Bootstrap start')
  if (import.meta.env.DEV && import.meta.env.VITE_USE_MOCK !== 'false') {
    console.log('[App] Mock enabled, setting up...')
    const { default: request } = await import('./api/request')
    const { setupMock } = await import('./mock')
    setupMock(request)
    console.log('[App] Mock setup done, request.constructor:', request.constructor.name)
  } else {
    console.log('[App] Mock disabled or not dev mode')
  }

  const app = createApp(App)

  app.use(createPinia())
  app.use(router)
  app.use(ElementPlus)

  for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
  }

  app.mount('#app')
}

bootstrap()
