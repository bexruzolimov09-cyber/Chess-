import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { Plugin } from 'vite';

const stockfishFiles = ['stockfish-19-lite-single.js', 'stockfish-19-lite-single.wasm'] as const;
const stockfishDirectory = resolve(process.cwd(), 'node_modules/stockfish/bin');
const multiplayerProxy = { '/socket.io': { target: 'http://127.0.0.1:3001', ws: true } };

function stockfishAssets(): Plugin {
  let productionBuild = false;
  return {
    name: 'stockfish-browser-assets',
    configResolved(config) {
      productionBuild = config.command === 'build';
    },
    configureServer(server) {
      server.middlewares.use('/stockfish', (request, response, next) => {
        const file = request.url?.replace(/^\/+/, '').split('?')[0];
        if (!file || !stockfishFiles.includes(file as (typeof stockfishFiles)[number])) {
          next();
          return;
        }

        void readFile(resolve(stockfishDirectory, file)).then((content) => {
          response.setHeader('Content-Type', file.endsWith('.wasm') ? 'application/wasm' : 'text/javascript');
          response.end(content);
        }).catch(next);
      });
    },
    async buildStart() {
      if (!productionBuild) return;
      for (const file of stockfishFiles) {
        this.emitFile({
          type: 'asset',
          fileName: `stockfish/${file}`,
          source: await readFile(resolve(stockfishDirectory, file)),
        });
      }
      this.emitFile({
        type: 'asset',
        fileName: 'stockfish/Copying.txt',
        source: await readFile(resolve(process.cwd(), 'node_modules/stockfish/Copying.txt')),
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), stockfishAssets()],
  server: {
    proxy: multiplayerProxy,
  },
  preview: {
    proxy: multiplayerProxy,
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'server/**/*.test.ts'],
  },
});