import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'md-html-convert',
    compatibilityDate: '2026-11-29',
    compatibilityFlags: ['nodejs_compat'],
    workersDev: false,
    previewUrls: false,
    observability: {
      logs: { enabled: true },
      issues: { enabled: true },
      traces: { enabled: true },
    },
    assets: {
      notFoundHandling: '404-page',
    },
    domains: ['md-html-convert.tktb-tess.dev'],
  },
});
