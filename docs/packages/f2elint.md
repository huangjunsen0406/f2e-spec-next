# `@f2e-spec-next/f2elint`

轻量、声明式的前端编码规范一键初始化 CLI。基于 `init-roll` 自动生成与安全合并项目规范配置，清理历史旧版配置文件；初始化完成后，日常检查与 CI 直接运行原生工具链。

## 交互式初始化（推荐）

在目标项目根目录执行：

```bash
npx @f2e-spec-next/f2elint@latest
```

交互式引导包含以下 6 个步骤：

1. **项目根目录**：默认当前工作目录；
2. **ESLint 规范预设**：`React + TypeScript` / `Vue 3 <script setup lang="ts">` / `Base JS / TS` / `自定义社区包`；
3. **Stylelint 17**：是否启用样式检查；
4. **代码格式化工具**：`Prettier 3` / `Oxfmt` / `暂不启用`（在 `custom` 模式下默认推荐「暂不启用」，防止与自带排版的社区包冲突）；
5. **VS Code 快捷代码片段（多选）**：默认根据预设自动预勾选 `vue` 或 `react`，支持多选或取消；
6. **Git 提交卡点**（检测到 `.git` 目录时显示）：按需启用 Husky v9 + `lint-staged`、Commitlint 以及可选的 `czg` 交互式提交（`pnpm commit`），并选择包管理器安装依赖。

## 命令行参数（非交互模式）

适用于脚手架二次封装或自动化初始化脚本：

```bash
# React + Stylelint + Prettier + React 代码片段 + Git 卡点
npx @f2e-spec-next/f2elint@latest . --template react --snippets react --stylelint --prettier --lint-staged --commitlint

# Vue 3 + Stylelint + Prettier + Vue 代码片段 + Git 卡点
npx @f2e-spec-next/f2elint@latest . --template vue --snippets vue --stylelint --prettier --lint-staged --commitlint

# Base + Oxfmt 高性能格式化
npx @f2e-spec-next/f2elint@latest . --template base --oxfmt --lint-staged

# 接入任意社区 ESLint 包（如 @antfu/eslint-config、@sxzz/eslint-config 或团队私有包）
npx @f2e-spec-next/f2elint@latest . --template custom --eslint-pkg @antfu/eslint-config --lint-staged --commitlint

# Monorepo 同时写入 Vue 3 + React 两套快捷代码片段
npx @f2e-spec-next/f2elint@latest . --template base --snippets vue,react
```

### 参数说明

| 参数                 | 说明                                                                           | 默认值  |
| :------------------- | :----------------------------------------------------------------------------- | :------ |
| `[project]`          | 目标项目根目录路径                                                             | `.`     |
| `--template <type>`  | 预设类型：`base` / `react` / `vue` / `custom`                                  | `react` |
| `--eslint-pkg <pkg>` | 社区 ESLint 配置包名（配合 `--template custom` 必填，支持 scoped 包名）        | -       |
| `--snippets <list>`  | 写入 `.vscode/f2e-spec-next.code-snippets`（可选 `vue`、`react`、`vue,react`） | -       |
| `--stylelint`        | 启用 Stylelint 17 样式检查                                                     | `false` |
| `--prettier`         | 启用 Prettier 3 格式化（自动挂载 `eslint-config-prettier/flat`）               | `false` |
| `--oxfmt`            | 启用 Oxfmt 格式化（自动挂载 `eslint-config-prettier/flat`）                    | `false` |
| `--lint-staged`      | 启用 Husky v9 + `lint-staged` 提交前检查                                       | `false` |
| `--commitlint`       | 启用 Commitlint 提交信息规范检查                                               | `false` |
| `--cz`               | 启用 `czg` 交互式提交（`pnpm commit`，复用 `commitlint.config.mjs` 中文引导）  | `false` |

## 接入自定义社区 ESLint 包

当指定 `--template custom --eslint-pkg <pkg>` 时，`f2elint` 会：

1. 将 `<pkg>` 写入 `package.json` 的 `devDependencies`；
2. 生成自适应工厂函数（如 `@antfu/eslint-config`）与静态数组导出的 `eslint.config.mjs`：

```js
import customConfig from '@antfu/eslint-config';

const resolved = typeof customConfig === 'function' ? customConfig() : customConfig;

export default Array.isArray(resolved) ? [...resolved] : resolved;
```

若同时勾选了 `--prettier` 或 `--oxfmt`，还会在数组末尾自动挂载 `eslint-config-prettier/flat`。

## VS Code 快捷代码片段

勾选 `--snippets` 后，会在项目根目录生成 `.vscode/f2e-spec-next.code-snippets`（可随项目提交到 Git，团队成员打开 VS Code 即自动生效，无需安装第三方片段插件）。

所有片段均严格符合 `@f2e-spec-next/eslint-config` 与 Prettier / Oxfmt 规范，生成即可直接通过 Lint 校验：

### Vue 3 片段（`--snippets vue`，作用域 `.vue`）

| 触发前缀              | 说明                                                         |
| :-------------------- | :----------------------------------------------------------- |
| `vbase` / `v3`        | Vue 3 `<script setup lang="ts">` 基础组件（CSS `scoped`）    |
| `vbase-scss` / `v3s`  | Vue 3 `<script setup lang="ts">` 基础组件（SCSS `scoped`）   |
| `vbase-props` / `v3p` | 带 `defineProps<Props>()` 与 `defineEmits<...>()` 的业务组件 |
| `vbase-model` / `v3m` | Vue 3.4+ `defineModel<T>()` 双向绑定组件                     |

### React 片段（`--snippets react`，作用域 `.tsx` / `.jsx`）

| 触发前缀 | 说明                                                   |
| :------- | :----------------------------------------------------- |
| `rfc`    | 现代 React 具名函数组件（自动以当前文件名作为组件名）  |
| `rfcp`   | 带 `export interface <Name>Props` 的业务函数组件       |
| `rfcd`   | 默认导出页面组件（`export default function <Name>()`） |
| `rhook`  | 自定义 React Hook 骨架（含 `useState` 示例）           |

## 自动清理与安全合并清单

- **安全合并**：`package.json`（scripts / devDependencies / lint-staged / prettier）、`.vscode/settings.json`、`.vscode/extensions.json`；
- **清理旧配置文件**：自动删除 `.eslintrc*`、`.eslintignore`、`.stylelintrc*`、`.prettierrc*`、`commitlint.config.js`，避免旧文件抢占优先级导致新配置不生效。

## Node API 调用

```ts
import f2elint from '@f2e-spec-next/f2elint';

await f2elint('./my-app', {
  template: 'vue',
  snippets: ['vue'],
  stylelint: true,
  prettier: true,
  lintStaged: true,
  commitlint: true,
});
```
