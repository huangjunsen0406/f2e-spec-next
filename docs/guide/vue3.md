# Vue 3 组合式（`<script setup>`）规范

`f2e-spec-next` 为 Vue 3 + TypeScript 提供全链路原生支持，覆盖 **ESLint 9**、**Stylelint 17**、**TypeScript（`vue-tsc`）** 与 **Vitest**。

## 一键接入

```bash
# 初始化代码规范（ESLint + Stylelint + Prettier + Husky/lint-staged + Commitlint）
npx @f2e-spec-next/f2elint@latest . --template vue --stylelint --prettier --lint-staged --commitlint

# 初始化 Vitest 测试环境（happy-dom + @vitejs/plugin-vue + @vue/test-utils）
npx @f2e-spec-next/f2etest@latest . --template vue
```

## 核心 ESLint 规则（`@f2e-spec-next/eslint-config` 的 `vue` 预设）

基于官方 `eslint-plugin-vue`（`flat/recommended`）与 `vue-eslint-parser`，叠加以下团队级规范：

| 分类           | 规则                                                          | 级别    | 说明                                                                        |
| :------------- | :------------------------------------------------------------ | :------ | :-------------------------------------------------------------------------- |
| **范式统一**   | `vue/component-api-style`                                     | `error` | 强制 `<script setup>`，禁止混写 Options API                                 |
|                | `vue/block-lang`                                              | `error` | 强制 `<script lang="ts">`                                                   |
|                | `vue/define-props-declaration`                                | `error` | 强制 `defineProps<Props>()` 类型声明                                        |
|                | `vue/define-emits-declaration`                                | `error` | 强制 `defineEmits<Emits>()` 类型声明                                        |
| **结构顺序**   | `vue/block-order`                                             | `warn`  | 统一顺序：`script` → `template` → `style`                                   |
|                | `vue/define-macros-order`                                     | `warn`  | 统一宏顺序：`defineOptions` → `defineProps` → `defineEmits` → `defineSlots` |
|                | `vue/padding-line-between-blocks`                             | `warn`  | 区块之间强制保留空行                                                        |
| **响应式安全** | `vue/no-ref-object-reactivity-loss`                           | `error` | 禁止解构或顶层拆包 `ref` 导致响应式丢失                                     |
|                | `vue/no-setup-props-reactivity-loss`                          | `warn`  | 提示直接解构 props 的响应式丢失风险                                         |
|                | `vue/require-typed-ref`                                       | `warn`  | 无初值 `ref()` 需显式标注泛型                                               |
|                | `vue/no-unused-emit-declarations` / `vue/no-unused-refs`      | `warn`  | 清理未使用的 emit 与模板 ref                                                |
|                | `vue/no-v-html`                                               | `warn`  | 防 XSS 注入提示                                                             |
| **模板简洁度** | `vue/component-name-in-template-casing`                       | `warn`  | 模板组件统一大驼峰（`PascalCase`）                                          |
|                | `vue/custom-event-name-casing`                                | `warn`  | 自定义事件统一小驼峰（`camelCase`）                                         |
|                | `vue/prefer-true-attribute-shorthand`                         | `warn`  | 布尔属性用简写（`<Btn disabled />`）                                        |
| **降噪关闭**   | `vue/multi-word-component-names` / `vue/require-default-prop` | `off`   | 允许 `App.vue`、`index.vue` 与 TS 可选 Props                                |

## 样式与类型配套

- **Stylelint 17**：内置 `postcss-html` 解析 `.vue` 单文件组件，放行 `:deep()`、`:slotted()`、`:global()` 与 `v-bind()`，并兼容 `<style lang="scss">` / `<style lang="less">`。
- **TypeScript**：继承 `@f2e-spec-next/tsconfig/vue.json`（开启 `jsx: "preserve"` 与 `verbatimModuleSyntax: true`），并通过 `pnpm typecheck`（`vue-tsc --noEmit`）校验模板类型。
