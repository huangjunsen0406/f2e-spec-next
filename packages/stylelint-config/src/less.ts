import postcssLess from 'postcss-less';
import type { Config } from 'stylelint';
import stylelintLess from 'stylelint-less';

export default {
  files: ['*.less', '**/*.less'],
  customSyntax: postcssLess,
  plugins: [stylelintLess],
  rules: {
    'at-rule-no-unknown': null,
    'less/no-duplicate-variables': true,
  },
} satisfies Config & { files: string[] };
