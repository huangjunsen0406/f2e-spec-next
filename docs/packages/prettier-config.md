# `@f2e-spec-next/prettier-config`

面向现代前端工程的 **Prettier 3 纯 ESM** 共享格式化配置，内置 `prettier-plugin-packagejson` 自动排序，并与 `@f2e-spec-next/oxfmt-config` 保持一致的排版风格。

## 安装

```bash
pnpm add -D prettier @f2e-spec-next/prettier-config
```

## 使用方式

### 方式一：在 `package.json` 中直接引用（推荐，最简洁）

```json
{
  "prettier": "@f2e-spec-next/prettier-config"
}
```

### 方式二：在 `prettier.config.mjs` 中继承并微调

当需要覆盖个别排版选项时，创建 `prettier.config.mjs`（并确保移除 `package.json` 中的 `"prettier"` 字段）：

```js
import prettierConfig from '@f2e-spec-next/prettier-config';

export default {
  ...prettierConfig,
  printWidth: 120,
};
```

## 内置配置清单

| 选项                      | 默认值                            | 说明                                                   |
| :------------------------ | :-------------------------------- | :----------------------------------------------------- |
| `printWidth`              | `100`                             | 每行最大字符数 100，兼顾现代宽屏与左右分屏 Code Review |
| `tabWidth`                | `2`                               | 2 空格缩进                                             |
| `useTabs`                 | `false`                           | 使用空格而非 Tab                                       |
| `semi`                    | `true`                            | 语句末尾保留分号                                       |
| `singleQuote`             | `true`                            | JS / TS / CSS 使用单引号                               |
| `jsxSingleQuote`          | `false`                           | JSX 属性使用双引号（与 HTML 保持一致）                 |
| `quoteProps`              | `'as-needed'`                     | 仅在必要时为对象属性加引号                             |
| `trailingComma`           | `'all'`                           | 所有合法位置保留尾随逗号，最小化 Git Diff              |
| `bracketSpacing`          | `true`                            | 对象字面量花括号内侧保留空格 `{ a: 1 }`                |
| `bracketSameLine`         | `false`                           | 多行 HTML / JSX 闭合尖括号另起一行                     |
| `arrowParens`             | `'always'`                        | 箭头函数单参数始终保留括号 `(x) => x`                  |
| `endOfLine`               | `'lf'`                            | 统一使用 LF 换行符                                     |
| `vueIndentScriptAndStyle` | `false`                           | Vue 单文件组件中 `<script>` 与 `<style>` 顶层不缩进    |
| `plugins`                 | `['prettier-plugin-packagejson']` | 自动按社区规范重排 `package.json` 字段顺序             |

::: tip 配合 pnpm 严格依赖隔离
本包内部已通过 `createRequire(import.meta.url).resolve('prettier-plugin-packagejson')` 解析插件绝对路径，业务项目在 pnpm 严格模式下无需手动重复安装 `prettier-plugin-packagejson`。
:::
