# 子包总览

`f2e-spec-next` 共包含 **9 个可独立发布与按需安装的 `@f2e-spec-next/*` 子包**：

## 脚手架工具（2 个）

- **`@f2e-spec-next/f2elint`**：规范一键初始化 CLI，支持内置 `react` / `vue` / `base` 预设及任意自定义社区 ESLint 包（`--template custom --eslint-pkg <pkg>`），内置官方推荐的 `eslint-config-prettier/flat` 解耦格式化方案。
- **`@f2e-spec-next/f2etest`**：Vitest 单元测试环境一键初始化 CLI，支持 `base` / `web` / `react` / `vue` / `preact` 五种模板。

## 规范配置包（7 个）

- **`@f2e-spec-next/eslint-config`**：ESLint 9+ Flat Config 共享配置，导出 `base`、`react`、`vue`（Vue 3 `<script setup lang="ts">`）三套预设。
- **`@f2e-spec-next/stylelint-config`**：Stylelint 17+ 纯 ESM 样式规范，内置 CSS / Less / SCSS 与 Vue 单文件组件（`postcss-html` + `:deep()` / `:slotted()` / `v-bind()`）支持。
- **`@f2e-spec-next/prettier-config`**：Prettier 3 纯 ESM 格式化配置（内置 `prettier-plugin-packagejson` 与 `vueIndentScriptAndStyle: false`）。
- **`@f2e-spec-next/oxfmt-config`**：Oxc 新一代 Rust 格式化器 Oxfmt 配置（风格与 Prettier 对齐）。
- **`@f2e-spec-next/tsconfig`**：TypeScript 共享预设（`base.json` / `node.json` / `web.json` / `react.json` / `vue.json`）。
- **`@f2e-spec-next/commitlint-config`**：Commitlint 纯 ESM 提交规范配置（原生友好支持中文提交描述）。
- **`@f2e-spec-next/markdownlint-config`**：Markdownlint 文档规范配置。
