// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages serves the repo under its name from main:/docs (keeper sets it up that way).
export default defineConfig({
  base: '/site-la-lucha-city-center',
  outDir: './docs',
  vite: { plugins: [tailwindcss()] },
});
