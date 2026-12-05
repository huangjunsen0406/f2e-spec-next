# 常见问题 (FAQ)

本文汇集了在现代前端工程中接入 `f2e-spec-next`（ESLint 9 Flat Config、Stylelint 17、Prettier 3 / Oxfmt、Vue 3、Husky v9）时最常遇到的问题与排查方案。

## 1. Stylelint 报错 `Unknown rule indentation` 或 `string-quotes`？

**原因**：Stylelint 从 v16 开始正式移除了全部 76 条内置排版类规则（如 `indentation`、`string-quotes`、`color-hex-case`、`max-empty-lines` 等），Stylelint 17 延续这一策略，仅专注样式语义与防错检查。

**排查与解决**：

- 检查项目根目录下是否还残留着旧版的 `.stylelintrc`、`.stylelintrc.json`、`.stylelintrc.js` 或 `package.json` 中的 `"stylelint"` 字段；
- 删除旧配置文件，统一保留 `f2elint` 生成的 `stylelint.config.mjs`；
- 样式文件的缩进、引号、换行交由 Prettier 3 或 Oxfmt 处理，不要再往 Stylelint 里手写排版规则。

## 2. 改了配置文件但不生效？（配置文件优先级覆盖陷阱）

现代工具链（ESLint、Stylelint、Prettier）都支持多种配置文件名，且**存在严格优先级**。如果项目是从旧工程迁移过来的，很容易出现「改了新文件，实际被旧文件覆盖」的情况。

### Stylelint 配置查找优先级（高 → 低）

1. `package.json` 中的 `"stylelint"` 字段（最高优先级）
2. `.stylelintrc` / `.stylelintrc.json` / `.stylelintrc.yaml` / `.stylelintrc.yml`
3. `.stylelintrc.js` / `.stylelintrc.mjs` / `.stylelintrc.cjs`
4. `stylelint.config.js` / `stylelint.config.mjs` / `stylelint.config.cjs`

### Prettier 配置查找优先级（高 → 低）

1. `package.json` 中的 `"prettier"` 字段（注意：`f2elint` 默认写入 `"prettier": "@f2e-spec-next/prettier-config"`）
2. `.prettierrc` / `.prettierrc.json` / `.prettierrc.yml` / `.prettierrc.yaml`
3. `.prettierrc.js` / `.prettierrc.mjs` / `prettier.config.mjs`

::: tip 建议
统一遵循「单一真源」原则：ESLint 只保留 `eslint.config.mjs`，Stylelint 只保留 `stylelint.config.mjs`，Prettier 如无自定义需求直接用 `package.json` 的 `"prettier"` 字段，需要覆写选项时再改为 `prettier.config.mjs` 并删除 `package.json` 中的 `"prettier"` 字段。
:::

## 3. 保存代码时 ESLint 和 Prettier 互相覆盖 / 反复跳动？

按顺序排查以下 3 点：

1. **确认 `eslint-config-prettier/flat` 在数组末尾**：打开 `eslint.config.mjs`，确保 `skipFormatting` 是导出数组的最后一项；
2. **确认未误装 `eslint-plugin-prettier`**：如果旧项目 `package.json` 里残留了 `eslint-plugin-prettier`，请卸载它并从配置中移除；
3. **检查 VS Code 默认格式化器**：在 `.vscode/settings.json` 中确认：
   - 使用 Prettier 时：`"editor.defaultFormatter": "esbenp.prettier-vscode"`，并确保已安装官方 Prettier 扩展；
   - 使用 Oxfmt 时：检查对应扩展或命令行脚本，避免多个格式化扩展同时接管同一语言。

## 4. 使用自定义社区包（如 `@antfu/eslint-config`）时如何处理格式化？

`@antfu/eslint-config` 默认内置了 `@stylistic` 格式化规则：

- **方案 A（推荐，全权交给社区包）**：运行 `f2elint` 时，格式化工具选择「暂不启用」，由 `eslint --fix` 一次性完成校验与排版；
- **方案 B（坚持使用 Prettier / Oxfmt）**：在 `f2elint` 中勾选 Prettier 或 Oxfmt，并在 `eslint.config.mjs` 中关闭社区包的 stylistic（如 `antfu({ stylistic: false })`），同时保留末尾的 `skipFormatting`。

## 5. Vue 3 项目在 VS Code 里 `.vue` 文件报红或提示找不到类型？

1. **卸载或禁用旧版 Vetur 插件**：Vue 3 必须使用官方 **`Vue - Official`（`Vue.volar`）**，Vetur 与 Volar 同时启用必定冲突；
2. **重启 TS Server**：在 VS Code 命令面板执行 `TypeScript: Restart TS Server` 或 `Vue: Restart Vue and TS servers`；
3. **检查 `tsconfig.json`**：确认继承了 `@f2e-spec-next/tsconfig/vue.json`，并且 `include` 包含了 `**/*.vue`；
4. **类型校验命令**：Vue 模板类型校验请使用 `vue-tsc --noEmit`（普通 `tsc --noEmit` 无法解析 `.vue` 模板）。

## 6. TypeScript ESLint 报 `was not found by the project service`？

**原因**：`@f2e-spec-next/eslint-config` 的 TypeScript 规则启用了 `typescript-eslint` v8 的 `projectService: true`（基于项目的 `tsconfig.json` 进行类型感知解析）。当你在项目里新建了不在 `tsconfig.json` `include` 范围内的 `.ts` / `.mts` 文件（例如 `docs/.vitepress/config.mts` 或独立脚本目录）时，ESLint 会提示找不到对应的 tsconfig。

**解决方法**（二选一）：

- **推荐**：在该子目录下放一个轻量的 `tsconfig.json`（例如 `docs/.vitepress/tsconfig.json`，`include: ["./**/*.mts", "./**/*.ts"]`），让 `projectService` 自动就近匹配；
- 或在根目录 `eslint.config.mjs` 的 `ignores` 中忽略无需校验的生成产物目录。

## 7. Husky v9 的 Git 钩子（`pre-commit` / `commit-msg`）没有触发？

1. **确认执行过 `prepare`**：克隆仓库或首次初始化后，需要运行一次 `pnpm install`（或手动执行 `pnpm prepare` / `npx husky`）来写入 `.git/config` 中的 `core.hooksPath`；
2. **确认项目根目录存在 `.git`**：交互式运行 `f2elint` 时，仅当检测到 `.git` 目录才会询问是否启用 Husky + `lint-staged` / Commitlint；若项目尚未初始化 Git，请先执行 `git init` 后再运行 `f2elint`；
3. **确认没有使用 `--no-verify`**：`git commit -n` / `--no-verify` 会显式跳过所有 Git 钩子。
