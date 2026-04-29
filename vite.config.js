import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd())
  
  return {
    plugins: [react()],
    assetsInclude: ['**/*.PNG', '**/*.png'],
    server: {
      port: env.VITE_PORT || 3000, // Default to 3000 if not specified
    },
    css: {
      preprocessorOptions: {
        less: {
          javascriptEnabled: true,
        },
      },
    },
    resolve: {
      alias: {
        '@': '/src',
      },
    },
    optimizeDeps: {
      include: [
        'rc-util',
        'rc-util/lib/warning',
        '@ant-design/icons',
        '@ant-design/icons-svg',
        '@ant-design/cssinjs',
        '@ant-design/cssinjs-utils'
      ],
      force: true
    },
    build: {
      commonjsOptions: {
        include: [/node_modules/],
        transformMixedEsModules: true
      },
    }
  }
})
