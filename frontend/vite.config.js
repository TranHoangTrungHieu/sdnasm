import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            '/auth': 'http://localhost:5000',
            '/quizzes': 'http://localhost:5000',
            '/questions': 'http://localhost:5000',
            '/question': 'http://localhost:5000'
        }
    }
})
