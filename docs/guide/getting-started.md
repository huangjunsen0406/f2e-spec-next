# 快速开始

## 环境要求

- Node.js `>= 20.19.0`
- pnpm `>= 10.0.0`（或 npm / yarn）

## 一键初始化项目规范

在你的业务项目根目录执行：

```bash
npx @f2e-spec-next/f2elint@latest
```

交互式引导将帮助你按需配置：

- **ESLint 9 Flat Config**：内置 `react`、`vue`（Vue 3 `<script setup lang="ts">`）、`base`，或选择「自定义社区包」输入任意 npm 包名（如 `@antfu/eslint-config`、`@sxzz/eslint-config` 或团队私有包）
- **Stylelint 17**：支持 CSS / Less / SCSS 与 Vue 单文件组件（含 `:deep()`、`:slotted()`、`v-bind()`）
- **代码格式化**：Prettier 3 或 Oxfmt（自动挂载 `eslint-config-prettier/flat` 彻底关闭排版冲突）
- **Git 提交卡点**：Husky v9 + Lint-Staged（按 `eslint --fix` → 格式化顺序执行）+ Commitlint
- **VS Code 集成**：保存自动修复、推荐插件（Vue 项目自动推荐 `Vue.volar`），并支持多选写入合规的 `.vscode/f2e-spec-next.code-snippets` 快捷代码片段（Vue 3：`vbase` / `vbase-scss` / `vbase-props` / `vbase-model`；React：`rfc` / `rfcp` / `rfcd` / `rhook`）

## 一键初始化 Vitest 测试环境

```bash
npx @f2e-spec-next/f2etest@latest
```

支持 `base`（Node）、`web`（happy-dom）、`react`、`vue`（Vue 3）与 `preact` 五种预设，并自动清理旧 Jest 配置。
