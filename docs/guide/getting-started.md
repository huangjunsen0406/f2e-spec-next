# 快速开始

## 环境要求

`f2e-spec-next` 坚持纯现代前端技术基线，不背负旧版 CommonJS / Node 16 / ESLint 8 历史包袱：

- **Node.js**：`>= 20.19.0`
- **包管理器**：推荐 **pnpm** `>= 10.0.0`（同样兼容 npm / Yarn）
- **编辑器**：推荐 **VS Code**，配合自动生成的 `.vscode/extensions.json` 与 `.vscode/settings.json`

## 第一步：一键初始化代码规范（`f2elint`）

在业务项目根目录执行交互式引导：

```bash
npx @f2e-spec-next/f2elint@latest
```

脚手架会引导你按需勾选并自动合并生成所有规范配置：

1. **选择 ESLint 规范预设**：
   - `React + TypeScript`（`@f2e-spec-next/eslint-config` 的 `react` 预设）
   - `Vue 3 <script setup lang="ts">`（`@f2e-spec-next/eslint-config` 的 `vue` 预设）
   - `Base JS / TS`（`@f2e-spec-next/eslint-config` 的 `base` 预设）
   - `自定义社区包`（手动输入任意 npm 包名，例如 `@antfu/eslint-config`、`@sxzz/eslint-config` 或团队私有包）
2. **样式检查**：按需启用 Stylelint 17（内置 CSS / Less / SCSS 与 Vue SFC 支持）
3. **代码格式化**：按需选择 **Prettier 3** 或 **Oxfmt**（自动在 `eslint.config.mjs` 末尾挂载 `eslint-config-prettier/flat`，彻底消除排版冲突）
4. **VS Code 快捷代码片段**：按需多选写入 `.vscode/f2e-spec-next.code-snippets`（Vue 3 含 `vbase` / `vbase-scss` / `vbase-props` / `vbase-model`；React 含 `rfc` / `rfcp` / `rfcd` / `rhook`）
5. **Git 提交卡点**（检测到 `.git` 目录时自动询问）：按需启用 Husky v9 + `lint-staged` + Commitlint（以及可选的 `czg` 交互式提交 `pnpm commit`）
6. **自动安装依赖**：选择 `pnpm` / `npm` / `yarn` 自动安装新增的 `devDependencies`

### 常用非交互式命令（适合 CI 或项目模板）

```bash
# React + Stylelint + Prettier + React 片段 + Git 卡点
npx @f2e-spec-next/f2elint@latest . --template react --snippets react --stylelint --prettier --lint-staged --commitlint

# Vue 3 + Stylelint + Prettier + Vue 片段 + Git 卡点
npx @f2e-spec-next/f2elint@latest . --template vue --snippets vue --stylelint --prettier --lint-staged --commitlint

# 纯 TS / Node 库 + Oxfmt 高性能格式化
npx @f2e-spec-next/f2elint@latest . --template base --oxfmt --lint-staged

# 接入任意社区 ESLint 预设包（如 @antfu/eslint-config）
npx @f2e-spec-next/f2elint@latest . --template custom --eslint-pkg @antfu/eslint-config --lint-staged --commitlint
```

## 第二步：一键初始化单元测试（`f2etest`）

如果需要为项目接入现代 Vitest 测试环境，可执行：

```bash
npx @f2e-spec-next/f2etest@latest
```

或通过参数直接指定模板（`base` / `web` / `react` / `vue` / `preact`）：

```bash
npx @f2e-spec-next/f2etest@latest . --template vue
```

脚手架会自动清理旧 Jest 配置文件，并生成标准的 `vitest.config.ts` 与 `test` / `test:watch` / `test:coverage` / `test:ui` 脚本。

## 第三步：日常开发与 CI 命令

初始化完成后，日常检查与修复**直接调用原生工具链**，没有任何封装黑盒：

```bash
# 检查全部代码与格式（CI 推荐）
pnpm lint

# 自动修复代码问题并统一排版（ESLint 先修逻辑，格式化器后排版）
pnpm lint:fix

# 运行单元测试
pnpm test
```

::: tip VS Code 最佳实践
初始化完成后，VS Code 右下角会弹出「安装推荐扩展」提示（包含 ESLint、Prettier / Oxfmt、Stylelint，Vue 项目还会自动推荐 `Vue.volar`）。安装后重载窗口，即可享受「保存时自动修复 + 自动格式化」与快捷代码片段。
:::

## 下一步

- 了解为什么采用轻量声明式架构与纯 ESM：[架构与设计理念](/guide/architecture)
- 查看 Vue 3 全链路规范配置：[Vue 3 组合式规范](/guide/vue3)
- 理解 ESLint 与 Prettier / Oxfmt 零冲突原理：[ESLint 与格式化解耦](/guide/formatting)
- 单独安装某个子包：[全部子包总览](/packages/overview)
