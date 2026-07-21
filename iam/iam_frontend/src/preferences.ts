import {
  appCopyrightPreferences,
  defineOverridesPreferences,
} from '@vben/preferences';

import { IAM_OVERVIEW_PATH } from '#/router/home-path';

export const overridesPreferences = defineOverridesPreferences({
  app: {
    accessMode: 'frontend',
    defaultHomePath: IAM_OVERVIEW_PATH,
    enableRefreshToken: false,
    name: import.meta.env.VITE_APP_TITLE,
  },
  copyright: appCopyrightPreferences,
});
