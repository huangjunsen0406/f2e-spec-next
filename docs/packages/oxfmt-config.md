# `@f2e-spec-next/oxfmt-config`

面向现代前端工程的 **Oxfmt**（Oxc 生态新一代 Rust 高性能代码格式化器）共享配置，核心排版风格与 `@f2e-spec-next/prettier-config` 保持完全对齐，并内置导入排序与 `package.json` 字段排序。

## 安装

```bash
pnpm add -D oxfmt @f2e-spec-next/oxfmt-config
```

## 使用方式

在项目根目录创建 `oxfmt.config.ts`：

```ts
export { default } from '@f2e-spec-next/oxfmt-config';
```

如需自定义覆写选项：

```ts
import baseConfig from '@f2e-spec-next/oxfmt-config';
import { defineConfig } from 'oxfmt';

export default defineConfig({
  ...baseConfig,
  printWidth: 120,
});
```

在 `package.json` 中配置脚本：

```json
{
  "scripts": {
    "format": "oxfmt --write .",
    "format:check": "oxfmt --check ."
  }
}
```

## 内置核心配置

- **基础排版风格与 Prettier 3 保持一致**：`printWidth: 100`、`tabWidth: 2`、`semi: true`、`singleQuote: true`、`jsxSingleQuote: false`、`trailingComma: 'all'`、`arrowParens: 'always'`、`endOfLine: 'lf'`、`vueIndentScriptAndStyle: false`；
- **开箱自带排序增强**：
  - `sortImports: {}`：自动按模块来源与字母序整理 `import` 语句；
  - `sortPackageJson: { sortScripts: true }`：自动排序 `package.json` 字段及 `scripts`；
  - `jsdoc: {}`：自动规整 JSDoc 注释格式；
- **默认忽略目录与产物**：已内置忽略 `build`、`coverage`、`dist`、`es`、`lib`、`node_modules`、各包管理器 lockfile 及 `*.min.js` / `*.min.css`。

## Prettier 3 vs Oxfmt 如何选择？

| 维度               | Prettier 3 (`prettier-config`)                                  | Oxfmt (`oxfmt-config`)                                          |
| :----------------- | :-------------------------------------------------------------- | :-------------------------------------------------------------- |
| **执行速度**       | JS 实现，常规项目完全够用                                       | Rust 实现，大型 Monorepo 格式化速度快一个数量级                 |
| **编辑器与插件**   | 生态最成熟，VS Code 插件与各类语言支持最全                      | 快速演进中，核心 JS/TS/JSX/CSS/HTML/Vue/JSON 均支持             |
| **内置排序**       | 通过 `prettier-plugin-packagejson` 排序 JSON                    | 原生内置 `sortImports` 与 `sortPackageJson`                     |
| **与 ESLint 协同** | 均在 `eslint.config.mjs` 末尾挂载 `eslint-config-prettier/flat` | 均在 `eslint.config.mjs` 末尾挂载 `eslint-config-prettier/flat` |

如果你追求零踩坑与最广泛的编辑器兼容，推荐先选 **Prettier 3**；如果团队是大型 Monorepo 或希望体验 Oxc Rust 工具链的极致性能，推荐选择 **Oxfmt**。
