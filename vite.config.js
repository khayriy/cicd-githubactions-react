import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base : '/cicd-githubactions-react/' , 
  server : {
    open : true , 
    port : 3001
  }
})
