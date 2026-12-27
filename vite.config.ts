import { defineConfig, lazyPlugins } from 'vite-plus';
import { sveltekit } from '@sveltejs/kit/vite';
import cloudflare from '@sveltejs/adapter-cloudflare';

export default defineConfig(async (_env) => {
  const kitPlugin = sveltekit({
    adapter: cloudflare(),
    paths: { origin: 'https://md-html-convert.tktb-tess.dev' },
    compilerOptions: {
      runes: (o) => (o.filename.split(/[/\\]/).includes('node_modules') ? undefined : true),
      experimental: { async: true },
    },
    experimental: { remoteFunctions: true },
  });

  return {
    plugins: lazyPlugins(() => [kitPlugin]),
    server: { port: 8000 },
    preview: { port: 8000 },
    build: { minify: 'oxc' },

    fmt: {
      singleQuote: true,
      useTabs: false,
      tabWidth: 2,
      sortPackageJson: true,
      svelte: true,
    },
    lint: {
      jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
      rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
      options: { typeAware: true, typeCheck: true },
    },
  };
});
