import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  APP_NAME: { public: true, static: true },
  APP_NAME_SUB: { public: true, static: true },
  BASE_URL: { public: true, static: true },
});
