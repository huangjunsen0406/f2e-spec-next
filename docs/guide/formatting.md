# ESLint 与 Prettier / Oxfmt 解耦协同方案

在现代前端工程中，**ESLint、Prettier、Stylelint 与 Vue 官方均明确推荐「校验与格式化彻底解耦」**：

- **ESLint**：专注代码质量、潜在 Bug、类型安全与架构范式检查；
- **Stylelint**：专注样式错误检查（无效色值、重复属性、未知单位等）；
- **Prettier 3 / Oxfmt**：专注全部代码与样式文件的排版格式化；
- **`eslint-config-prettier/flat`**：挂在 `eslint.config.mjs` 末尾，一键关闭所有会与格式化器打架的 ESLint 排版规则（包括 `@stylistic/*` 与 `vue/html-*`）。

## 为什么放弃 `eslint-plugin-prettier` 与 `stylelint-prettier`？

1. **告别满屏红线干扰**：少一个空格、多一个空行本就不该是 ESLint `error`，开发时专注逻辑，保存时静默格式化即可。
2. **大幅提升运行速度**：无需在 ESLint 内部反复同步调用 Prettier 重新解析 AST 与生成 Diff。
3. **统一兼容 Prettier 3 与 Oxfmt**：无论团队选用成熟的 Prettier 3，还是追求极致速度的新一代 Rust 格式化器 Oxfmt，只需在 `eslint.config.mjs` 末尾追加 `eslint-config-prettier/flat` 即可零冲突协同。
4. **Stylelint 16/17 官方已移除所有排版规则**：新版 Stylelint 核心不再提供 `indentation`、`string-quotes` 等排版规则，天然与 Prettier / Oxfmt 互补，不再需要 `stylelint-prettier`。

## 标准配置示例

### 1. `eslint.config.mjs`

```js
import { vue } from '@f2e-spec-next/eslint-config';
import skipFormatting from 'eslint-config-prettier/flat';

export default [
  ...vue,
  // 业务自定义规则写在这里
  // 务必将 skipFormatting 放在数组最后，覆盖前面所有排版规则
  skipFormatting,
];
```

::: warning 顺序非常关键
`eslint-config-prettier/flat` 必须放在 `export default [...]` 数组的**最后一项**；如果你在它后面又追加了包含样式规则的插件配置，那些规则会重新生效并导致冲突。
:::

### 2. 修复与校验命令顺序

在 `package.json` 的 `scripts` 中，自动修复必须遵循 **「先 ESLint 修逻辑，最后 Formatter 统一排版」** 的顺序：

```json
{
  "scripts": {
    "lint": "eslint . && prettier --check .",
    "lint:fix": "eslint --fix . && prettier --write ."
  }
}
```

如果选用 Oxfmt：

```json
{
  "scripts": {
    "lint": "eslint . && oxfmt --check .",
    "lint:fix": "eslint --fix . && oxfmt --write ."
  }
}
```

### 3. `lint-staged` 顺序串行（避免竞态覆盖）

同一类文件在 `lint-staged` 中必须放在同一个命令数组中串行执行，避免两个工具同时改写同一个文件造成竞态：

```json
{
  "lint-staged": {
    "*.{cjs,cts,js,jsx,mjs,mts,ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.vue": ["eslint --fix", "stylelint --fix", "prettier --write"],
    "*.{css,less,scss}": ["stylelint --fix", "prettier --write"],
    "*.{html,json,md,yaml,yml}": ["prettier --write"]
  }
}
```

### 4. VS Code 保存自动修复与格式化

`f2elint` 初始化时会自动合并以下 `.vscode/settings.json` 配置：

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.fixAll.stylelint": "explicit"
  }
}
```

这样每次按 `Cmd + S` / `Ctrl + S` 时，VS Code 会自动先执行 ESLint / Stylelint 修复，再由默认格式化器完成排版，两者互不打架。

## 使用自定义社区 ESLint 包时的协同建议

如果通过 `f2elint --template custom --eslint-pkg <pkg>` 接入了社区配置包：

- **自带完整排版能力的包**（例如 `@antfu/eslint-config` 默认自带 `@stylistic` 排版）：
  - 推荐在 `f2elint` 交互式引导的「选择代码格式化工具」中选 **「暂不启用」**，让 ESLint 统一负责检查与排版（`f2elint` 已针对 `custom` 模式将该项置顶为默认推荐）；
  - 如果你仍想坚持用 Prettier / Oxfmt 排版，在 `f2elint` 中同时勾选 Prettier / Oxfmt 即可，生成的 `eslint.config.mjs` 会自动在末尾追加 `eslint-config-prettier/flat`，同样可以和平共处（也可在 `@antfu/eslint-config` 中传 `{ stylistic: false }` 进一步提速）。
- **纯代码质量检查包**：直接搭配 Prettier 3 或 Oxfmt 使用即可。
