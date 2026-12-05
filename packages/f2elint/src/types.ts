export type TemplateType = 'base' | 'react';

export interface F2elintOptions {
  template?: TemplateType;
  stylelint?: boolean;
  prettier?: boolean;
  oxfmt?: boolean;
  commitlint?: boolean;
  lintStaged?: boolean;
  disableLog?: boolean;
  bumpDependencies?: boolean;
}
