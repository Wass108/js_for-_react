import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: (chemin) => {
          if (chemin.includes('/node_modules/three/')) return 'three';
          if (chemin.includes('/node_modules/maplibre-gl/')) return 'maplibre';
          if (chemin.includes('/node_modules/')) return 'bibliotheques';
        },
      },
    },
  },
});
