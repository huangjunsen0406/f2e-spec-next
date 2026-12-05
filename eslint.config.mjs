import { base } from '@f2e-spec-next/eslint-config';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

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
  eslintPluginPrettierRecommended,
  {
    rules: {
      'no-console': 'off',
    },
  },
];
