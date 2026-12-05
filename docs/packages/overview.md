# 全部子包总览

`f2e-spec-next` 采用 pnpm Monorepo 架构，共包含 **9 个独立发布、可按需安装组合的 `@f2e-spec-next/*` 子包**。

- 如果你想一键接入完整规范体系，直接运行 [`@f2e-spec-next/f2elint`](/packages/f2elint) 与 [`@f2e-spec-next/f2etest`](/packages/f2etest)；
- 如果你只需要单独引入某一项能力（例如只用 ESLint、Stylelint、Prettier、Oxfmt 或 TSConfig），可以直接点击下方表格查看对应子包的独立接入文档。

## 脚手架工具（2 个）

| 子包名                                        | 核心定位                      | 主要能力                                                                                                    |
| :-------------------------------------------- | :---------------------------- | :---------------------------------------------------------------------------------------------------------- |
| [`@f2e-spec-next/f2elint`](/packages/f2elint) | 前端代码规范一键初始化 CLI    | 交互式/命令行初始化 ESLint（内置 + 自定义社区包）、Stylelint、Prettier / Oxfmt、Git 卡点与 VS Code 快捷片段 |
| [`@f2e-spec-next/f2etest`](/packages/f2etest) | Vitest 测试环境一键初始化 CLI | 支持 `base` / `web` / `react` / `vue` / `preact` 5 种测试预设，并自动清理历史 Jest 配置                     |

## 规范配置包（7 个）

| 子包名                                                                | 核心定位               | 关键特性                                                                                            |
| :-------------------------------------------------------------------- | :--------------------- | :-------------------------------------------------------------------------------------------------- |
| [`@f2e-spec-next/eslint-config`](/packages/eslint-config)             | ESLint 9+ Flat Config  | 导出 `base`、`react`、`vue`（Vue 3 `<script setup lang="ts">`）三套预设，内置 TypeScript 类型感知   |
| [`@f2e-spec-next/stylelint-config`](/packages/stylelint-config)       | Stylelint 17+ 样式规范 | 纯 ESM，内置 CSS / Less / SCSS 与 Vue SFC（`postcss-html` + `:deep()` / `:slotted()` / `v-bind()`） |
| [`@f2e-spec-next/prettier-config`](/packages/prettier-config)         | Prettier 3 格式化配置  | 纯 ESM，内置 `prettier-plugin-packagejson` 自动排序与 `vueIndentScriptAndStyle: false`              |
| [`@f2e-spec-next/oxfmt-config`](/packages/oxfmt-config)               | Oxfmt 格式化配置       | Oxc 新一代 Rust 高性能格式化器，风格与 `prettier-config` 保持一致，内置导入与 `package.json` 排序   |
| [`@f2e-spec-next/tsconfig`](/packages/tsconfig)                       | TypeScript Strict 预设 | 提供 `base.json`、`node.json`、`web.json`、`react.json`、`vue.json` 5 套共享配置                    |
| [`@f2e-spec-next/commitlint-config`](/packages/commitlint-config)     | Commitlint 提交规范    | 基于 Conventional Commits，纯 ESM，原生友好支持中文提交描述                                         |
| [`@f2e-spec-next/markdownlint-config`](/packages/markdownlint-config) | Markdownlint 文档规范  | 静态 JSON 配置，规范列表符号、代码块语言与常见技术专有名词大小写                                    |
