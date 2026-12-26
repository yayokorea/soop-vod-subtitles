import { defineConfig } from 'vite';
import monkey from 'vite-plugin-monkey';
import pkg from './package.json' with { type: 'json' };
import locales from './src/locales.json' with { type: 'json' };

const repo = 'https://github.com/yayokorea/soop-vod-subtitles';
const artifact = 'soop-vod-subtitles.user.js';
const raw = 'https://raw.githubusercontent.com/yayokorea/soop-vod-subtitles/main/dist/';

function metadata(field) {
  return Object.fromEntries([['', locales.ko[field]], ...Object.entries(locales)
    .map(([code, locale]) => [code, locale[field]])]);
}

export default defineConfig({
  build: { minify: false },
  plugins: [monkey({
    entry: 'src/main.js',
    userscript: {
      name: metadata('name'),
      description: metadata('description'),
      namespace: 'local.soop.vod.subtitles',
      version: pkg.version,
      author: pkg.author,
      license: pkg.license,
      icon: 'https://res.sooplive.com/afreeca.ico',
      homepage: pkg.homepage,
      homepageURL: repo,
      source: pkg.repository.url,
      supportURL: pkg.bugs,
      updateURL: raw + 'soop-vod-subtitles.meta.js',
      downloadURL: raw + artifact,
      match: ['https://vod.sooplive.com/player/*'],
      'run-at': 'document-idle',
      grant: ['GM_registerMenuCommand', 'GM_xmlhttpRequest', 'unsafeWindow'],
      connect: ['api.m.sooplive.com', 'translate-api.sooplive.com'],
      noframes: true,
    },
    build: { fileName: artifact, metaFileName: 'soop-vod-subtitles.meta.js' },
  })],
});
