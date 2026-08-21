import { createPinia } from 'pinia'
import piniaPluginPersistuni from 'pinia-plugin-persist-uni'
import type { App } from 'vue'

const pinia = createPinia()
pinia.use(piniaPluginPersistuni)

export function setupStore(app: App) {
  app.use(pinia)
}

export { pinia }
