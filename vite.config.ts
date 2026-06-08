import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const isDev = mode === 'development'

  return {
    plugins: [react(), tailwindcss()],

    resolve: {
      alias: {
        '@': '/src',
      },
    },

    server: isDev
      ? {
          host: true,
          port: 5173,
          strictPort: true,
          // ⚠️ REQUIRED: tells Vite what public URL nginx is serving from
          // Without this, hot-reload asset URLs break through the nginx proxy
          origin: 'https://finadvisor.allcognix.com',
          allowedHosts: [
            'finadvisor.allcognix.com',
            'api-finadvisor.allcognix.com',
            'localhost',
            'frontend',
          ],
          watch: {
            usePolling: true,
            interval: 1000,
          },
          hmr: {
            protocol: 'wss',
            host: 'finadvisor.allcognix.com',
            clientPort: 443,
            timeout: 30000,
          },
        }
      : {
          host: true,
          port: 5173,
          strictPort: true,
        },

    preview: {
      host: '0.0.0.0',
      port: 5173,
    },

    build: {
      outDir: 'dist',
      sourcemap: false,
      minify: 'esbuild',
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        onwarn(warning, warn) {
          if (warning.code === 'MODULE_LEVEL_DIRECTIVE') return
          warn(warning)
        },
      },
    },

    esbuild: {
      logOverride: { 'this-is-undefined-in-esm': 'silent' },
    },
  }
})










// import { defineConfig, loadEnv } from 'vite'
// import react from '@vitejs/plugin-react-swc'
// import tailwindcss from '@tailwindcss/vite'

// export default defineConfig(({ mode }) => {
//   const env = loadEnv(mode, process.cwd(), '')
//   const isDev = mode === 'development'

//   return {
//     plugins: [react(), tailwindcss()],

//     resolve: {
//       alias: {
//         '@': '/src',
//       },
//     },

//     server: isDev
//       ? {
//           host: true,
//           port: 5173,
//           strictPort: true,
//           allowedHosts: [
//             'finadvisor.allcognix.com',
//             'localhost',
//             'frontend',
//             '.allcognix.com',
//           ],
//           watch: {
//             usePolling: true,
//             interval: 1000,
//           },
//           hmr: {
//             protocol: 'wss',
//             host: 'finadvisor.allcognix.com',
//             port: 5173,
//             clientPort: 443,
//             timeout: 30000,
//           },
//         }
//       : {
//           host: true,
//           port: 5173,
//           strictPort: true,
//         },

//     build: {
//       outDir: 'dist',
//       sourcemap: false,
//       minify: 'esbuild',
//       chunkSizeWarningLimit: 1000,
//       rollupOptions: {
//         onwarn(warning, warn) {
//           if (warning.code === 'MODULE_LEVEL_DIRECTIVE') return
//           warn(warning)
//         },
//       },
//     },

//     esbuild: {
//       logOverride: { 'this-is-undefined-in-esm': 'silent' },
//     },
//   }
// })
