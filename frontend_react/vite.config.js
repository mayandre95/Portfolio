import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Keep CRA's output folder so netlify.toml (publish = "build") stays valid
  build: {
    outDir: 'build',
  },
  server: {
    port: 3000,
  },
});
