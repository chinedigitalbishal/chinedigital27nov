import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import express from 'express';
import path from 'path';
import {Connect, defineConfig, Plugin} from 'vite';
import {createPayPalRouter} from './server/paypalRouter.ts';
import {createMailRouter} from './server/mailRouter.ts';

function chinePayPalApiPlugin(): Plugin {
  const mountBackendApis = (middlewares: Connect.Server) => {
    const paypalApp = express();
    paypalApp.set('trust proxy', 1);
    paypalApp.use(createPayPalRouter());
    middlewares.use('/api/paypal', paypalApp as unknown as Connect.NextHandleFunction);

    const mailApp = express();
    mailApp.set('trust proxy', 1);
    mailApp.use(createMailRouter());
    middlewares.use('/api/mail', mailApp as unknown as Connect.NextHandleFunction);
  };

  return {
    name: 'chine-backend-api',
    configureServer(server) {
      mountBackendApis(server.middlewares);
    },
    configurePreviewServer(server) {
      mountBackendApis(server.middlewares);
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
      allowedHosts: [
        '.ngrok-free.app',
        '.ngrok-free.dev',
        '.ngrok.app',
        '.ngrok.io',
        '.trycloudflare.com',
      ],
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
