# @f2e-spec-next/f2elint

面向现代前端工程的规范一键初始化脚手架，基于 `init-roll` 声明式模板合并引擎，直接配置原生 ESLint 9+（支持 `react` / `vue` / `base` 或任意社区包）、Stylelint 17+、Prettier 3 / Oxfmt、Husky v9 + Lint-Staged 与 Commitlint。

ESLint 与 Prettier / Oxfmt 采用官方推荐的**解耦方案**（通过 `eslint-config-prettier/flat` 关闭冲突排版规则，修复阶段先 `eslint --fix` 再 `prettier --write` / `oxfmt --write`），零冲突、性能更佳。

## 快速开始

### 交互式初始化（推荐）

```bash
npx @f2e-spec-next/f2elint@latest
```

### 非交互式命令行

```bash
# React + Stylelint + Prettier + 提交卡点
npx @f2e-spec-next/f2elint@latest . --template react --stylelint --prettier --lint-staged --commitlint

# Vue 3 (<script setup lang="ts">) + Stylelint + Prettier + VS Code 快捷片段 + 提交卡点与交互式提交
npx @f2e-spec-next/f2elint@latest . --template vue --snippets vue --stylelint --prettier --lint-staged --commitlint --cz

# 自定义社区 ESLint 配置包（如 @antfu/eslint-config），同时启用 Vue + React 快捷片段
npx @f2e-spec-next/f2elint@latest . --template custom --eslint-pkg @antfu/eslint-config --snippets vue,react --lint-staged --commitlint
```
