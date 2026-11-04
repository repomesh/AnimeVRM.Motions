import { defineConfig } from 'vite';

// 本番と preview は game.megyo.jp/motions/、開発サーバーはルートで動かす。
export default defineConfig(({ command, isPreview }) => ({
  base: process.env.SITE_BASE ?? (command === 'build' || isPreview ? '/motions/' : '/'),
  server: { port: 5194 },
  build: { target: 'es2022' },
}));
