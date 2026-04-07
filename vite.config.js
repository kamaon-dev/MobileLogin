import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'build',   // 기본 'dist' 대신 'build' 폴더로 출력
  },
  base: '/MobileLogin/', // GitHub Pages에서 서브 경로 지정
})
