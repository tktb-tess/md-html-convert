import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'md-html-convert',
    compatibilityDate: '2026-11-29',
    compatibilityFlags: ['nodejs_compat'],
    workersDev: false,
    previewUrls: false,
    domains: ['md-html-convert.tktb-tess.dev'],
    observability: {
      logs: { enabled: true },
      issues: { enabled: true },
    },
  },
});
