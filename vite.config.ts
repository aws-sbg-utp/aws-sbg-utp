import { readdir, unlink } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Allow only verified web fonts and their original license notices.
const approvedFontAssets = new Set([
  'fonts/ibm-plex-sans/ibm-plex-sans-variable-latin1-r1-0-0.woff2',
  'fonts/ibm-plex-sans/OFL.txt',
  'fonts/ibm-plex-mono/ibm-plex-mono-regular-latin1-r2-5-0.woff2',
  'fonts/ibm-plex-mono/ibm-plex-mono-medium-latin1-r2-5-0.woff2',
  'fonts/ibm-plex-mono/OFL.txt',
])

function filterPublishedAssets(): Plugin {
  return {
    name: 'sbg-filter-published-assets',
    apply: 'build',
    async writeBundle({ dir }) {
      if (!dir || resolve(dir) !== resolve('dist')) throw new Error('El filtro de publicación requiere la salida dist.')
      const assets = join(dir, 'assets')
      const entries = await readdir(assets, { recursive: true, withFileTypes: true })

      for (const entry of entries) {
        if (entry.isDirectory()) continue
        const path = join(entry.parentPath, entry.name)
        const relative = path.slice(assets.length + 1).replaceAll('\\', '/')
        if (entry.name === '.DS_Store' || (relative.startsWith('fonts/') && !approvedFontAssets.has(relative))) {
          await unlink(path)
        }
      }
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    filterPublishedAssets(),
  ],
})
