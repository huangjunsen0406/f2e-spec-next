import { base } from '@f2e-spec-next/eslint-config';
import skipFormatting from 'eslint-config-prettier/flat';

export default [
  {
    ignores: [
      '**/dist/**',
      '**/build/**',
      '**/coverage/**',
      '**/templates/**',
      '**/fixtures/**',
      'docs/.vitepress/cache/**',
      'docs/.vitepress/dist/**',
    ],
  },
  ...base,
  skipFormatting,
  {
    rules: {
      'no-console': 'off',
    },
  },
];
