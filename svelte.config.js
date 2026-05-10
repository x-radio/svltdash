import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  compilerOptions: {
    runes: ({ filename }) =>
      (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
  },
  kit: {
    adapter: adapter({
      pages: 'build',
      assets: 'build',
      fallback: 'index.html',   // SPA‑fallback, чтобы всё велось на один index
      precompress: true         // оставляем, как у тебя
    }),
    output: {
      bundleStrategy: 'inline'  // КЛЮЧЕВОЕ: инлайн всего в HTML
    },
    router: {
      type: 'hash'              // КЛЮЧЕВОЕ: роутинг через #, работает и при file://
    }
  }
};

export default config;