import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1000 }, // a cena 3D é carregada sob demanda
  test: { environment: 'node' },
});
