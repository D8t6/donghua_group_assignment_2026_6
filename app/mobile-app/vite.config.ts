import { defineConfig } from 'vite'
import uniModule from '@dcloudio/vite-plugin-uni'

// 处理 ESM/CJS 双层 default 导出问题
const uni = (uniModule as any).default || uniModule

export default defineConfig({
  plugins: [uni()],
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ['legacy-js-api', 'import'],
      },
    },
  },
})
