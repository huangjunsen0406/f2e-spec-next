# `@f2e-spec-next/eslint-config`

面向现代前端工程的 **ESLint 9+ Flat Config** 共享配置包，纯 ESM，开箱支持 TypeScript 类型感知、`@stylistic`、React 与 Vue 3 `<script setup lang="ts">`。

## 安装

```bash
pnpm add -D eslint @f2e-spec-next/eslint-config
```

如果你同时使用 Prettier 3 或 Oxfmt，强烈建议一并安装 `eslint-config-prettier`：

```bash
pnpm add -D eslint-config-prettier
```

## 导出预设

本包具名导出三套开箱即用的 Flat Config 数组：

| 预设名  | 适用场景                          | 内置插件与核心能力                                                                      |
| :------ | :-------------------------------- | :-------------------------------------------------------------------------------------- |
| `base`  | 纯 JavaScript / TypeScript / Node | `.gitignore` 自动忽略、`@eslint/js`、`@stylistic/eslint-plugin`、`typescript-eslint` v8 |
| `react` | React 18 / 19 + TypeScript        | `base` + `eslint-plugin-react`（含 `jsx-runtime`）+ `eslint-plugin-react-hooks`         |
| `vue`   | Vue 3 `<script setup lang="ts">`  | `base` + `eslint-plugin-vue`（`flat/recommended`）+ `vue-eslint-parser` + TS 规则接管   |

## 配置示例（`eslint.config.mjs`）

### React + TypeScript 项目

```js
import { react } from '@f2e-spec-next/eslint-config';
import skipFormatting from 'eslint-config-prettier/flat';

export default [
  ...react,
  {
    rules: {
      // 按需覆写业务规则
    },
  },
  skipFormatting,
];
```

### Vue 3 + TypeScript 项目

```js
import { vue } from '@f2e-spec-next/eslint-config';
import skipFormatting from 'eslint-config-prettier/flat';

export default [...vue, skipFormatting];
```

### 纯 TypeScript / Node 项目

```js
import { base } from '@f2e-spec-next/eslint-config';
import skipFormatting from 'eslint-config-prettier/flat';

export default [...base, skipFormatting];
```

## 核心规则设计原则

1. **自动读取 `.gitignore`**：内置 `eslint-config-flat-gitignore`，无需重复在 ESLint 中维护一份 `dist` / `coverage` / `node_modules` 忽略清单。
2. **轻量高速 TypeScript 校验**：基于 `typescript-eslint` v8 纯 AST 解析，默认不强依赖 `projectService`，开箱兼容根目录 `vitest.config.ts` / `vite.config.ts` / `oxfmt.config.ts` 等不在业务 `tsconfig.json` 中的配置文件，运行速度更快；类型检查统一交给原生 `tsc --noEmit` / `vue-tsc --noEmit`。
3. **实用主义降噪**：
   - 关闭过于死板、收益低的规则（如 `@typescript-eslint/no-explicit-any`、`@typescript-eslint/explicit-function-return-type`、`vue/multi-word-component-names`、`react/react-in-jsx-scope`）；
   - 对真正会导致运行时 Bug 的规则保持 `error`（如 `react-hooks/rules-of-hooks`、`vue/no-ref-object-reactivity-loss`、`@typescript-eslint/no-unused-vars`、`@typescript-eslint/no-shadow`）。
4. **原生适配格式化解耦**：末尾追加 `eslint-config-prettier/flat` 即可关闭全部 `@stylistic/*` 与模板排版规则，与 Prettier 3 / Oxfmt 无缝协作。

::: tip 配置文件命名说明
ESLint 9+ Flat Config 支持 `eslint.config.js`、`eslint.config.mjs`、`eslint.config.cjs`（以及 TypeScript 形式 `eslint.config.ts` / `.mts`）。本体系统一推荐 **`eslint.config.mjs`**，确保无论项目 `package.json` 是否声明 `"type": "module"` 都能以原生 ESM 加载。
:::

完整的 Vue 3 规则清单可参考 [Vue 3 组合式规范](/guide/vue3)。
