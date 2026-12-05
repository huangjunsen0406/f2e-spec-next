# f2e-spec-next

面向现代前端工程的编码规范与脚手架工具集（基于最新版 `alibaba/f2e-spec` 架构从零重构）。

- **全量现代基线**：Node.js `>= 20.19`、纯 ESM、TypeScript Strict、ESLint 9+ Flat Config、Stylelint 17+、Prettier 3 / Oxfmt、Vitest、Husky v9 + Lint-Staged。
- **轻量无黑盒**：CLI 专注声明式模板合并与初始化，日常扫描与修复直接运行原生工具链。

## 子包一览

| 包名                                                                   | 职责说明                                                       |
| :--------------------------------------------------------------------- | :------------------------------------------------------------- |
| [`@f2e-spec-next/f2elint`](./packages/f2elint)                         | 规范一键初始化脚手架（交互式 + 非交互式 CLI）                  |
| [`@f2e-spec-next/f2etest`](./packages/f2etest)                         | Vitest 测试环境一键初始化脚手架（Node / Web / React / Preact） |
| [`@f2e-spec-next/eslint-config`](./packages/eslint-config)             | ESLint 9+ Flat Config 共享配置（`base` / `react`）             |
| [`@f2e-spec-next/stylelint-config`](./packages/stylelint-config)       | Stylelint 17+ 纯 ESM 样式规范配置（CSS / Less / SCSS）         |
| [`@f2e-spec-next/prettier-config`](./packages/prettier-config)         | Prettier 3 共享格式化配置（内置 `package.json` 排序）          |
| [`@f2e-spec-next/oxfmt-config`](./packages/oxfmt-config)               | Oxfmt（Oxc Rust 格式化器）共享配置                             |
| [`@f2e-spec-next/tsconfig`](./packages/tsconfig)                       | TypeScript 共享预设（`base` / `node` / `web` / `react`）       |
| [`@f2e-spec-next/commitlint-config`](./packages/commitlint-config)     | Commitlint 纯 ESM 提交信息规范（支持中文提交描述）             |
| [`@f2e-spec-next/markdownlint-config`](./packages/markdownlint-config) | Markdownlint 文档规范配置                                      |

## 快速开始

### 一键接入代码规范

```bash
npx @f2e-spec-next/f2elint@latest
```

### 一键接入 Vitest 测试环境

```bash
npx @f2e-spec-next/f2etest@latest
```

## 本地开发

```bash
pnpm install
pnpm build
pnpm typecheck
pnpm lint
pnpm test
pnpm docs:dev
```

## License

[MIT](./LICENSE)
