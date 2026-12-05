# @f2e-spec-next/f2elint

面向现代前端工程的规范一键初始化脚手架，基于 `init-roll` 声明式模板合并引擎，直接配置原生 ESLint 9+（支持内置预设或输入任意社区 ESLint 配置包）、Stylelint 17+、Prettier 3 / Oxfmt、Husky v9 + Lint-Staged 与 Commitlint，零运行时黑盒封装。

## 快速开始

### 交互式初始化（推荐）

```bash
npx @f2e-spec-next/f2elint@latest
```

### 非交互式命令行

```bash
# 内置 React + Prettier + Stylelint + 提交卡点
npx @f2e-spec-next/f2elint@latest . --template react --stylelint --prettier --lint-staged --commitlint

# 使用任意社区 ESLint 配置包（如 @antfu/eslint-config、@sxzz/eslint-config）
npx @f2e-spec-next/f2elint@latest . --template custom --eslint-pkg @antfu/eslint-config --lint-staged --commitlint
```

### Node.js API

```ts
import f2elint from '@f2e-spec-next/f2elint';

await f2elint('./my-app', {
  template: 'custom',
  eslintPkg: '@antfu/eslint-config',
  stylelint: true,
  lintStaged: true,
  commitlint: true,
});
```
