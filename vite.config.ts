import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the static build works on GitHub Pages project sites.
export default defineConfig({plugins:[react()], base:'./'})
