# Vue 3 组合式（`<script setup>`）规范

`f2e-spec-next` 为 Vue 3 + TypeScript 提供全链路原生支持，完整打通 **ESLint 9**、**Stylelint 17**、**Prettier 3 / Oxfmt**、**TypeScript（`vue-tsc`）**、**Vitest** 与 **VS Code 快捷片段**。

## 一键接入

```bash
# 1. 初始化代码规范（ESLint + Stylelint + Prettier + Vue 快捷片段 + Git 卡点）
npx @f2e-spec-next/f2elint@latest . --template vue --snippets vue --stylelint --prettier --lint-staged --commitlint

# 2. 初始化 Vitest 测试环境（happy-dom + @vitejs/plugin-vue + @vue/test-utils）
npx @f2e-spec-next/f2etest@latest . --template vue
```

## 核心 ESLint 规则（`vue` 预设）

`@f2e-spec-next/eslint-config` 的 `vue` 预设基于官方 `eslint-plugin-vue`（`flat/recommended`）、`vue-eslint-parser` 与 `typescript-eslint`，并叠加了针对 Vue 3 组合式 API 的团队级规则：

| 分类           | 规则                                                          | 级别    | 说明                                                                        |
| :------------- | :------------------------------------------------------------ | :------ | :-------------------------------------------------------------------------- |
| **范式统一**   | `vue/component-api-style`                                     | `error` | 强制 `<script setup>`，禁止混写 Options API                                 |
|                | `vue/block-lang`                                              | `error` | 强制 `<script lang="ts">`                                                   |
|                | `vue/define-props-declaration`                                | `error` | 强制 `defineProps<Props>()` 类型声明                                        |
|                | `vue/define-emits-declaration`                                | `error` | 强制 `defineEmits<Emits>()` 类型声明                                        |
| **结构顺序**   | `vue/block-order`                                             | `warn`  | 统一区块顺序：`script` → `template` → `style`                               |
|                | `vue/define-macros-order`                                     | `warn`  | 统一宏顺序：`defineOptions` → `defineProps` → `defineEmits` → `defineSlots` |
|                | `vue/padding-line-between-blocks`                             | `warn`  | 顶层区块之间保留空行                                                        |
| **响应式安全** | `vue/no-ref-object-reactivity-loss`                           | `error` | 禁止解构或顶层拆包 `ref` 导致响应式丢失                                     |
|                | `vue/no-setup-props-reactivity-loss`                          | `warn`  | 提示直接解构 `props` 带来的响应式丢失风险                                   |
|                | `vue/require-typed-ref`                                       | `warn`  | 无初值 `ref()` 需显式标注泛型类型                                           |
|                | `vue/no-unused-emit-declarations` / `vue/no-unused-refs`      | `warn`  | 清理未使用的 emit 与模板 ref                                                |
|                | `vue/no-v-html`                                               | `warn`  | 防范 XSS 注入风险提示                                                       |
| **模板简洁度** | `vue/component-name-in-template-casing`                       | `warn`  | 模板中组件标签统一大驼峰（`PascalCase`）                                    |
|                | `vue/custom-event-name-casing`                                | `warn`  | 自定义事件名统一小驼峰（`camelCase`）                                       |
|                | `vue/prefer-true-attribute-shorthand`                         | `warn`  | 布尔属性使用简写（如 `<Btn disabled />`）                                   |
|                | `vue/no-useless-v-bind` / `vue/no-useless-mustaches`          | `warn`  | 清理多余的动态绑定与插值表达式                                              |
| **降噪关闭**   | `vue/multi-word-component-names` / `vue/require-default-prop` | `off`   | 允许 `App.vue`、`index.vue` 与 TS 可选 Props                                |

同时，在 `.vue` 文件中已将 `no-undef`、`no-unused-vars`、`no-redeclare`、`no-shadow` 交由 `@typescript-eslint/*` 接管，彻底避免 `interface` / `type` 在 SFC 内被误报。

## 样式、类型与格式化配套

### 1. Stylelint 17 单文件组件支持

`@f2e-spec-next/stylelint-config` 内置了针对 `*.vue` 的 override：

- 通过 `postcss-html` 自动提取并校验 `<style>` 区块；
- 放行 Vue 专属伪类 `:deep()`、`:slotted()`、`:global()`；
- 放行 Vue CSS 绑定函数 `v-bind()`；
- 同时兼容 `<style scoped>`、`<style lang="scss" scoped>` 与 `<style lang="less" scoped>`。

### 2. Prettier / Oxfmt 零冲突排版

- `@f2e-spec-next/prettier-config` 与 `@f2e-spec-next/oxfmt-config` 均默认设置 `vueIndentScriptAndStyle: false`（`<script>` 与 `<style>` 顶层不额外缩进 2 格，减少无效缩进层级）；
- `eslint-config` 的 `vue` 预设本身也已关闭 `vue/html-indent`、`vue/max-attributes-per-line` 等排版规则，配合 `eslint-config-prettier/flat` 实现零打架。

### 3. TypeScript 与 `vue-tsc`

在项目根目录 `tsconfig.json` 中继承 `@f2e-spec-next/tsconfig/vue.json`：

```json
{
  "extends": "@f2e-spec-next/tsconfig/vue.json",
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.vue"]
}
```

该预设内置 `jsx: "preserve"`、`verbatimModuleSyntax: true`、`moduleDetection: "force"`，搭配 `vue-tsc --noEmit` 校验模板类型。

### 4. VS Code 推荐插件与快捷片段

使用 `--template vue` 初始化时，`.vscode/extensions.json` 会自动推荐 **`Vue.volar`**；若勾选 `--snippets vue`，还会在 `.vscode/f2e-spec-next.code-snippets` 写入 4 个完全符合上述规则的快捷片段（`vbase`、`vbase-scss`、`vbase-props`、`vbase-model`），输入后即可一键生成规范的 `<script setup lang="ts">` → `<template>` → `<style scoped>` 骨架。

详细片段列表请查看 [f2elint 文档 - VS Code 快捷代码片段](/packages/f2elint#vs-code-快捷代码片段)。
