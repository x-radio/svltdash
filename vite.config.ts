import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit(),
    visualizer({
      filename: 'stats.html',
    //   filename: 'stats.json',    // если хочешь json вместо html
    //   template: 'raw-data',      // для json
      emitFile: true,               // чтобы файл оказался в output
    })
  ]
});