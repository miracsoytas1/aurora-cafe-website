import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    site: env.PUBLIC_SITE_URL || 'https://aurora-cafe.vercel.app',
    vite: {
      plugins: [tailwindcss()],
      css: {
        transformer: 'postcss',
      },
      build: {
        minify: false,
      },
    },
    output: 'static',
  };
});
