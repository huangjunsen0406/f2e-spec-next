export type TemplateType = 'base' | 'react' | 'vue' | 'custom';

export type SnippetType = 'vue' | 'react';

export interface F2elintOptions {
  template?: TemplateType;
  /** 当 template 为 custom 时指定的社区 ESLint 配置包名（如 @antfu/eslint-config） */
  eslintPkg?: string;
  /** 需要写入 .vscode/f2e-spec-next.code-snippets 的快捷代码片段集合 */
  snippets?: SnippetType[];
  stylelint?: boolean;
  prettier?: boolean;
  oxfmt?: boolean;
  commitlint?: boolean;
  /** 启用 czg 交互式提交（pnpm commit） */
  cz?: boolean;
  lintStaged?: boolean;
  disableLog?: boolean;
  bumpDependencies?: boolean;
}
