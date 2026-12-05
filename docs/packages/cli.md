# CLI 脚手架详解

## `@f2e-spec-next/f2elint`

### 常用命令示例

```bash
# 1. 交互式引导（推荐）
npx @f2e-spec-next/f2elint@latest

# 2. React + Stylelint + Prettier + Git 卡点
npx @f2e-spec-next/f2elint@latest . --template react --stylelint --prettier --lint-staged --commitlint

# 3. Vue 3 (<script setup lang="ts">) + Stylelint + Prettier + Vue 快捷片段 + Git 卡点
npx @f2e-spec-next/f2elint@latest . --template vue --snippets vue --stylelint --prettier --lint-staged --commitlint

# 4. Base + Oxfmt 高性能格式化
npx @f2e-spec-next/f2elint@latest . --template base --oxfmt --lint-staged

# 5. 接入任意社区 ESLint 配置包（如 @antfu/eslint-config、@sxzz/eslint-config 或私有包）
npx @f2e-spec-next/f2elint@latest . --template custom --eslint-pkg @antfu/eslint-config --lint-staged --commitlint
```

### 参数说明

| 参数                 | 说明                                                                        | 默认值  |
| :------------------- | :-------------------------------------------------------------------------- | :------ |
| `--template <type>`  | 预设类型：`base` / `react` / `vue` / `custom`                               | `react` |
| `--eslint-pkg <pkg>` | 社区 ESLint 配置包名（配合 `--template custom`）                            | -       |
| `--snippets <list>`  | 写入 `.vscode/f2e-spec-next.code-snippets`（`vue` / `react` / `vue,react`） | -       |
| `--stylelint`        | 启用 Stylelint 17 样式检查                                                  | `false` |
| `--prettier`         | 启用 Prettier 3 代码格式化（配合 `eslint-config-prettier/flat`）            | `false` |
| `--oxfmt`            | 启用 Oxfmt 格式化（配合 `eslint-config-prettier/flat`）                     | `false` |
| `--lint-staged`      | 启用 Husky v9 + Lint-Staged 提交前卡点                                      | `false` |
| `--commitlint`       | 启用 Commitlint 提交信息检查                                                | `false` |

---

## `@f2e-spec-next/f2etest`

### 常用命令示例

```bash
# 交互式初始化
npx @f2e-spec-next/f2etest@latest

# 非交互式指定模板（base / web / react / vue / preact）
npx @f2e-spec-next/f2etest@latest . --template vue
```
