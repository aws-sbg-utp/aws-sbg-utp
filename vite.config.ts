import { readdir, unlink } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Fonts in public/ are source assets. Add a relative path only after verifying its web distribution permission.
const approvedFonts = new Set<string>()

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
        if (entry.name === '.DS_Store' || (relative.startsWith('fonts/') && !approvedFonts.has(relative))) {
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
