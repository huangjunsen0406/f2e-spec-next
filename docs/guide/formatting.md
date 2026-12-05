# ESLint 与 Prettier / Oxfmt 解耦协同方案

在现代前端工程中，**ESLint、Prettier 与 Vue 官方均推荐职责彻底分离**：

- **ESLint**：专注代码质量、潜在 Bug 与架构范式检查；
- **Prettier / Oxfmt**：专注代码排版与格式化；
- **`eslint-config-prettier/flat`**：挂在 `eslint.config.mjs` 末尾，关闭所有会与格式化器打架的 ESLint 排版规则（包括 `@stylistic/*` 与 `vue/html-*`）。

## 为什么不用 `eslint-plugin-prettier`？

1. **避免满屏红线干扰**：少个空格或换行不再报 ESLint error，保存时静默格式化即可。
2. **性能更快**：避免 ESLint 内部同步反复调用 Prettier 解析 AST。
3. **统一兼容 Prettier 3 与 Oxfmt**：无论团队选择 Prettier 还是新一代 Rust 格式化器 Oxfmt，只需在 ESLint 末尾追加 `eslint-config-prettier/flat` 即可零冲突协同。

## 推荐配置与执行顺序

### `eslint.config.mjs`

```js
import { vue } from '@f2e-spec-next/eslint-config';
import skipFormatting from 'eslint-config-prettier/flat';

export default [...vue, skipFormatting];
```

### 修复与校验顺序（关键）

- **自动修复（先修逻辑，最后统一排版）**：
  ```bash
  eslint --fix . && prettier --write .
  # 或 Oxfmt：
  eslint --fix . && oxfmt --write .
  ```
- **CI 校验（各自独立报告）**：
  ```bash
  eslint . && prettier --check .
  ```
- **`lint-staged`（同一文件顺序执行，防止并发竞态）**：
  ```json
  {
    "*.{cjs,cts,js,jsx,mjs,mts,ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.vue": ["eslint --fix", "stylelint --fix", "prettier --write"]
  }
  ```
