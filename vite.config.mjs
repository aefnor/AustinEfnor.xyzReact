import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Material UI 3's JSS dependency expects Webpack's browser global shim.
  define: { global: 'globalThis' },
  // React 16.3 predates the automatic JSX runtime.
  plugins: [
    react({ jsxRuntime: 'classic' }),
    {
      name: 'react-16-classic-dependencies',
      enforce: 'post',
      config(config) {
        // The React plugin includes these even with the classic transform.
        config.optimizeDeps.include = config.optimizeDeps.include.filter(
          (id) => !['react/jsx-runtime', 'react/jsx-dev-runtime'].includes(id),
        );
      },
    },
  ],
  optimizeDeps: {
    exclude: ['react/jsx-runtime', 'react/jsx-dev-runtime'],
    rolldownOptions: { transform: { jsx: { runtime: 'classic' } } },
  },
  server: { port: 3000 },
  build: { outDir: 'build' },
  test: { environment: 'jsdom', globals: true },
});
