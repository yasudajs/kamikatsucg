import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/kamikatsucg/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/app-icon.svg'],
      manifest: {
        name: 'クリーン・ガーディアンズ上勝（仮）',
        short_name: '上勝ガーディアンズ',
        description: '徳島県上勝町の44分別と日常の資源循環を育成・探索・地域防衛ゲームへ拡張するPWAアプリ',
        theme_color: '#1b4332',
        background_color: '#f4f7f2',
        display: 'standalone',
        start_url: '/kamikatsucg/',
        scope: '/kamikatsucg/',
        icons: [
          {
            src: 'icons/app-icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
});
