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
      precompress: true         // сжимает все файлы, рядом кладет br и gz
    }),
    output: {
      bundleStrategy: 'inline'  // КЛЮЧЕВОЕ: инлайн всего в HTML
    },
    // router: {                //по умолчанию - pathname
    //   type: 'hash'              // КЛЮЧЕВОЕ: роутинг через #, работает и при file://
    // }
  }
};

export default config;