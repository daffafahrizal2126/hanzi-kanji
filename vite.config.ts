
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteStaticCopy } from 'vite-plugin-static-copy'

export default defineConfig({
  plugins: [
    react(),
    viteStaticCopy({
      targets: [
        { src: 'node_modules/hanzi-writer-data/*.json', dest: 'assets/hanzi-data' },
        { src: 'node_modules/animCJK/svgsJa/*.svg', dest: 'assets/animcjk/svgsJa' }
      ]
    })
  ]
})
