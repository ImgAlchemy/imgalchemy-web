import { base } from '@imgalchemy/config/eslint';
import { next } from '@imgalchemy/config/eslint-next';

export default [
  {
    ignores: [
      '**/node_modules/',
      '**/.next/',
      '**/out/',
      '**/dist/',
      '**/coverage/',
      'apps/web/test-results/',
      '**/next-env.d.ts',
    ],
  },
  ...base,
  ...next('apps/web'),
];
