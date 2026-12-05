# `@f2e-spec-next/stylelint-config`

面向现代前端工程的 **Stylelint 17+ 纯 ESM** 共享样式规范配置，内置 **CSS**、**Less**、**SCSS** 与 **Vue 单文件组件（`.vue`）** 支持。

## 安装

```bash
pnpm add -D stylelint @f2e-spec-next/stylelint-config
```

## 使用方式

在项目根目录创建 `stylelint.config.mjs`：

```js
export default {
  extends: ['@f2e-spec-next/stylelint-config'],
};
```

如需叠加业务自定义规则：

```js
export default {
  extends: ['@f2e-spec-next/stylelint-config'],
  rules: {
    'selector-max-id': 1,
  },
};
```

## 核心特性

### 1. 内置多预处理器与 Vue SFC 解析

无需在业务项目中手动安装或拼接复杂的 `customSyntax` 与 `overrides`，本包已全部内置：

| 文件类型 | 内置解析器 / 插件                 | 专属放行与规则                                                             |
| :------- | :-------------------------------- | :------------------------------------------------------------------------- |
| `.css`   | Stylelint 原生 CSS 解析器         | 放行 `:global` / `:local` / `:export` / `:deep` / `:slotted` 与 `rpx` 单位 |
| `.less`  | `postcss-less` + `stylelint-less` | `less/no-duplicate-variables: true`                                        |
| `.scss`  | `postcss-scss` + `stylelint-scss` | `scss/double-slash-comment-whitespace-inside: "always"`                    |
| `.vue`   | `postcss-html`                    | 放行 Vue 专属伪类（`:deep()`、`:slotted()`、`:global()`）与 `v-bind()`     |

### 2. 兼顾小程序与 Web Components

- `selector-type-no-unknown` 自动忽略 `custom-elements` 及常见小程序标签（`page`、`swiper`、`icon`、`radio`、`checkbox`、`slider`、`picker`、`navigator`、`lifestyle`）；
- `unit-no-unknown` 自动放行小程序响应式单位 `rpx`。

### 3. 专注质量与防错，排版交给 Formatter

延续 Stylelint 16/17 官方理念，本配置不内置缩进、引号、换行等排版类规则，仅保留高价值的防错与约定规则：

- **默认严重级别**：`defaultSeverity: 'warning'`，平缓接入存量项目不阻断开发；
- **防错规则**：`color-no-invalid-hex`、`declaration-block-no-duplicate-properties`、`declaration-block-no-shorthand-property-overrides`、`function-calc-no-unspaced-operator`、`keyframe-declaration-no-important`、`property-no-unknown`、`no-duplicate-selectors` 等；
- **简洁约定**：`color-hex-length: 'short'`、`length-zero-no-unit`（忽略 CSS 自定义属性）、`selector-max-id: 0`；
- **自动忽略脚本文件**：默认忽略 `**/*.js`、`**/*.jsx`、`**/*.ts`、`**/*.tsx`。

::: warning 注意旧配置文件覆盖
如果项目迁移自旧版本 Stylelint，请务必删除历史 `.stylelintrc*` 文件与 `package.json` 中的 `"stylelint"` 字段，否则它们会覆盖 `stylelint.config.mjs`（详见 [FAQ - 配置文件优先级](/guide/faq#_2-改了配置文件但不生效-配置文件优先级覆盖陷阱)）。
:::
