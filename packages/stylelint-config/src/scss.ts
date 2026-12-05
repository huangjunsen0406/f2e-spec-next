import * as postcssScss from 'postcss-scss';
import type { Config } from 'stylelint';
import stylelintScss from 'stylelint-scss';

export default {
  files: ['*.scss', '**/*.scss'],
  customSyntax: postcssScss,
  plugins: [...stylelintScss],
  rules: {
    'at-rule-no-unknown': null,
    'scss/double-slash-comment-whitespace-inside': 'always',
  },
} satisfies Config & { files: string[] };
