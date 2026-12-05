# @f2e-spec-next/stylelint-config

面向现代前端工程的 Stylelint 17 共享样式规范配置（纯 ESM），开箱支持 CSS、SCSS、Less、CSS Modules 与 Vue 单文件组件（含 `:deep()`、`:slotted()`、`v-bind()`）。

## 安装

```bash
pnpm add -D stylelint @f2e-spec-next/stylelint-config
```

## 使用

在项目根目录创建 `stylelint.config.mjs`：

```js
/** @type {import('stylelint').Config} */
export default {
  extends: ['@f2e-spec-next/stylelint-config'],
};
```
