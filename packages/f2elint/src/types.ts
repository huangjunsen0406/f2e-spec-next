export type TemplateType = 'base' | 'react' | 'vue' | 'custom';

export interface F2elintOptions {
  template?: TemplateType;
  /** 当 template 为 custom 时指定的社区 ESLint 配置包名（如 @antfu/eslint-config） */
  eslintPkg?: string;
  stylelint?: boolean;
  prettier?: boolean;
  oxfmt?: boolean;
  commitlint?: boolean;
  lintStaged?: boolean;
  disableLog?: boolean;
  bumpDependencies?: boolean;
}
