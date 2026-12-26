import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function normalizeBase(input: string): string {
  if (!input || input === '/') return '/';
  const trimmed = input.replace(/^\/+|\/+$/g, '');
  return `/${trimmed}/`;
}

export default defineConfig(({ command }) => {
  // Dev & Vitest run at root ('/'). Production builds default to '/enr/' for
  // https://emperorsmartsolutions.com/enr/ (override anytime with VITE_BASE_PATH=/).
  const basePath =
    command === 'build'
      ? normalizeBase(process.env.VITE_BASE_PATH ?? '/enr/')
      : '/';

  return {
    root: __dirname,
    base: basePath,
    publicDir: path.resolve(__dirname, 'public'),
    plugins: [
      react(),
      {
        name: 'prefix-public-css-assets',
        transform(code, id) {
          if (!id.endsWith('.css') || basePath === '/') return null;
          if (!code.includes('/assets/')) return null;
          return {
            code: code.replace(/url\(\s*(['"]?)\/assets\//g, `url($1${basePath}assets/`),
            map: null,
          };
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
        '@components': path.resolve(__dirname, 'src/components'),
        '@pages': path.resolve(__dirname, 'src/pages'),
        '@content': path.resolve(__dirname, 'src/content'),
        '@styles': path.resolve(__dirname, 'src/styles'),
        '@hooks': path.resolve(__dirname, 'src/hooks'),
        '@context': path.resolve(__dirname, 'src/context'),
      },
    },
    server: {
      host: '127.0.0.1',
      port: 5173,
      strictPort: true,
    },
    preview: {
      host: '127.0.0.1',
      port: 4173,
      strictPort: true,
    },
    build: {
      outDir: path.resolve(__dirname, 'dist'),
      assetsDir: 'assets',
      emptyOutDir: true,
      sourcemap: false,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor-react',
                test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
                priority: 20,
              },
              {
                name: 'vendor-gsap',
                test: /node_modules[\\/]gsap[\\/]/,
                priority: 15,
              },
            ],
          },
        },
      },
    },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: [path.resolve(__dirname, 'src/test/setup.ts')],
    },
  };
});
