import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The language this domain serves; the shared code reads it as __LOCALE__.
export default defineConfig({
  plugins: [react()],
  define: { __LOCALE__: JSON.stringify('en') },
  optimizeDeps: {
    include: ['lucide-react', 'react-icons'],
  },
});
