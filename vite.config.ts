import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import express from 'express';
import path from 'path';
import {Connect, defineConfig, Plugin} from 'vite';
import {createPayPalRouter} from './server/paypalRouter.ts';

function chinePayPalApiPlugin(): Plugin {
  const mountPayPal = (middlewares: Connect.Server) => {
    const app = express();
    app.set('trust proxy', 1);
    app.use(createPayPalRouter());
    middlewares.use('/api/paypal', app as unknown as Connect.NextHandleFunction);
  };

  return {
    name: 'chine-paypal-api',
    configureServer(server) {
      mountPayPal(server.middlewares);
    },
    configurePreviewServer(server) {
      mountPayPal(server.middlewares);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), chinePayPalApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      assetsInlineLimit: 4096,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor-react',
                test: /[\\/]node_modules[\\/](react|react-dom)[\\/]/,
                priority: 20,
              },
              {
                name: 'vendor-three',
                test: /[\\/]node_modules[\\/]three[\\/]/,
                priority: 20,
              },
            ],
          },
        },
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'lucide-react', 'three'],
    },
    server: {
      // Pre-warm core entry & key pages so cold requests load fast
      warmup: {
        clientFiles: [
          './src/main.tsx',
          './src/App.tsx',
          './src/index.css',
          './src/pages/HomePage.tsx',
          './src/pages/ServiceDetailPage.tsx',
          './src/pages/PhpWebsiteDevelopmentPage.tsx',
        ],
      },
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
