import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import Sitemap from 'vite-plugin-sitemap'

const courseRoutes = [
  '/arabic-courses',
  '/spoken-gulf-arabic-course',
  '/standard-arabic-course',
  '/arabic-grammar-course',
  '/arabic-poetry-course',
  '/quran-reading-memorization-course',
  '/islamic-studies',
  '/hadith-studies-course',
  '/islamic-fiqh-course',
  '/nikah-guidance-course',
  '/english-courses',
  '/spoken-english-course',
  '/urdu-courses',
  '/urdu-poetry-course',
  '/pashto-courses',
  '/pashto-poetry-course',
]

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    Sitemap({
      hostname: 'https://my-own-website-seven-eta.vercel.app',
      dynamicRoutes: courseRoutes,
    }),
  ],
})
