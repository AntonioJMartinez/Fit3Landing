import { defineConfig } from 'vite';
import path from 'node:path';

import { htmlEntries } from './scripts/page-manifest.mjs';

export default defineConfig({
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        htmlEntries.map((file) => [
          file === 'index.html' ? 'main' : file.replace(/\/index\.html$/, '').replaceAll('/', '-'),
          path.resolve(import.meta.dirname, file),
        ])
      ),
    },
  },
});
