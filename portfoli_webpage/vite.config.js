import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The fonts the first screen uses: Young Serif for the name and the section
// list, Atkinson 400 and 500 for the intro and the list's facts. Preloading
// them starts the downloads with the HTML instead of after the CSS, so the
// name doesn't flash in a fallback font on a first visit.
const PRELOAD_FONTS = [
  /young-serif-latin-400-normal-.*\.woff2$/,
  /atkinson-hyperlegible-next-latin-400-normal-.*\.woff2$/,
  /atkinson-hyperlegible-next-latin-500-normal-.*\.woff2$/,
]

function preloadFonts() {
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml(html, ctx) {
      const files = Object.keys(ctx.bundle ?? {})
      return PRELOAD_FONTS.flatMap((pattern) => files.filter((file) => pattern.test(file))).map((file) => ({
        tag: 'link',
        attrs: { rel: 'preload', href: `/${file}`, as: 'font', type: 'font/woff2', crossorigin: '' },
        injectTo: 'head-prepend',
      }))
    },
  }
}

// Served from the root of the domain
export default defineConfig({
  base: '/',
  plugins: [react(), preloadFonts()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
})
