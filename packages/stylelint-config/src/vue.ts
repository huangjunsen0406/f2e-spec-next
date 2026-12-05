import postcssHtml from 'postcss-html';
import type { Config } from 'stylelint';

export default {
  files: ['*.vue', '**/*.vue'],
  customSyntax: postcssHtml,
  rules: {
    'at-rule-no-unknown': null,
    'function-no-unknown': [
      true,
      {
        ignoreFunctions: ['v-bind'],
      },
    ],
  },
} satisfies Config & { files: string[] };
