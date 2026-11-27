import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from "vite-plugin-svgr";

export default defineConfig({
  base: '/',
  plugins: [react(), svgr()],
  build: {
    outDir: 'build', // CRA's default build output
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Lets stylesheets load Bootstrap as `bootstrap/scss/...`
        loadPaths: ['node_modules'],
        // Hide deprecation warnings raised inside Bootstrap's own source
        quietDeps: true,
        // Our only remaining @import is the Bootstrap bridge in
        // src/assets/stylesheets/_bootstrap.scss, which needs @import until
        // Bootstrap supports Sass modules.
        silenceDeprecations: ['import'],
      },
    },
  },
});
