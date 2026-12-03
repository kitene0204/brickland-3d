import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// Vite 개발 서버 및 빌드 설정
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Tailwind CSS v4 플러그인 적용
  ],
  server: {
    host: true, // 같은 Wi-Fi에 연결된 아이패드에서도 접속할 수 있도록 허용
    port: 5173,
  },
  build: {
    chunkSizeWarningLimit: 900,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'three-vendor', test: /node_modules[\\/](three|@react-three)/ },
            { name: 'supabase-vendor', test: /node_modules[\\/]@supabase/ },
            { name: 'react-vendor', test: /node_modules[\\/](react|react-dom|zustand)/ },
          ],
        },
      },
    },
  },
});
