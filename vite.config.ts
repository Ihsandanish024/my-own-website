import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import Sitemap from 'vite-plugin-sitemap'

const sitemapRoutes = [
  '/about',
  '/contact',
  '/blogs',
  '/portfolio',
  '/arabic-courses',
  '/spoken-gulf-arabic-course',
  '/standard-arabic-course',
  '/arabic-grammar-course',
  '/arabic-poetry-course',
  '/quran-reading-memorization-course',
  '/quran-studies/qaida',
  '/quran-studies/nazra',
  '/quran-studies/hifz',
  '/islamic-studies',
  '/hadith-studies-course',
  '/islamic-fiqh-course',
  '/nikah-guidance-course',
  '/english-courses',
  '/english-courses/grammar',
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
      dynamicRoutes: sitemapRoutes,
      exclude: ['/googledd3c64179ce126ae'],
      changefreq: {
        '*': 'monthly',
        '/': 'weekly',
        '/blogs': 'weekly',
      },
      priority: {
        '*': 0.8,
        '/': 1,
        '/arabic-courses': 0.9,
        '/english-courses': 0.9,
        '/urdu-courses': 0.9,
        '/pashto-courses': 0.9,
      },
      lastmod: new Date('2026-12-07T00:00:00.000Z'),
      generateRobotsTxt: false,
      readable: true,
    }),
  ],
})
