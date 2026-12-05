# @f2e-spec-next/f2elint

## 0.3.0

### Minor Changes

- 24fa0aa: - `commitlint` 模板统一生成 `commitlint.config.mjs`（`export { default } from '@f2e-spec-next/commitlint-config'`）
  - 新增可选的 `--cz` 参数及交互式提问，支持按需集成 `czg` 交互式提交（`pnpm commit`）

## 0.2.0

### Minor Changes

- 2d8d39b: - 切换为官方推荐的 `eslint-config-prettier/flat` 解耦格式化方案，彻底消除 ESLint 与 Prettier / Oxfmt 排版冲突
  - 新增 `--template vue` Vue 3 初始化模板（含 `Vue.volar` 推荐插件）
  - 新增 `--template custom --eslint-pkg <pkg>` 支持接入任意社区 ESLint 配置包
  - 新增可选的 Vue 3 / React VS Code 快捷代码片段（交互式多选或 `--snippets vue,react` 写入 `.vscode/f2e-spec-next.code-snippets`）

### Patch Changes

- Updated dependencies [2d8d39b]
  - @f2e-spec-next/prettier-config@0.2.0
