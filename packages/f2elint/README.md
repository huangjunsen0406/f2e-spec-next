# @f2e-spec-next/f2elint

面向现代前端工程的规范一键初始化脚手架，基于 `init-roll` 声明式模板合并引擎，直接配置原生 ESLint 9+、Stylelint 17+、Prettier 3 / Oxfmt、Husky v9 + Lint-Staged 与 Commitlint，零运行时黑盒封装。

## 快速开始

### 交互式初始化（推荐）

```bash
npx @f2e-spec-next/f2elint@latest
```

### 非交互式命令行

```bash
npx @f2e-spec-next/f2elint@latest . --template react --stylelint --prettier --lint-staged --commitlint
```

### Node.js API

```ts
import f2elint from '@f2e-spec-next/f2elint';

await f2elint('./my-app', {
  template: 'react',
  stylelint: true,
  prettier: true,
  lintStaged: true,
  commitlint: true,
});
```
