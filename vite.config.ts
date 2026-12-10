import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';
import cssInjectedByJs from 'vite-plugin-css-injected-by-js';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [
    solid(),
    cssInjectedByJs({
      injectCode: (cssCode) =>
        `if (typeof document !== 'undefined') { if (typeof GM_addStyle === 'function') { GM_addStyle(${cssCode}); } else if (typeof GM !== 'undefined' && typeof GM.addStyle === 'function') { GM.addStyle(${cssCode}); } else { const style = document.createElement('style'); style.textContent = ${cssCode}; document.head.appendChild(style); } }`,
    }),
  ],
  server: { host: '0.0.0.0', allowedHosts: true, port: 3000 },
  build: {
    target: 'esnext',
    rollupOptions: {
      input: 'src/index.tsx',
      output: { entryFileNames: '[name].js' },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@components': fileURLToPath(
        new URL('./src/components', import.meta.url),
      ),
      '@utils': fileURLToPath(new URL('./src/utils', import.meta.url)),
    },
  },
});
