# 快速开始

## 环境要求

- Node.js `>= 20.19.0`
- pnpm `>= 10.0.0`（或 npm / yarn）

## 一键初始化项目规范

在你的业务项目根目录执行：

```bash
npx @f2e-spec-next/f2elint@latest
```

交互式引导将帮助你按需配置：

- **ESLint 9 Flat Config**：内置 `base` / `react`，或选择「自定义社区包」输入任意 npm 包名（如 `@antfu/eslint-config`、`@sxzz/eslint-config` 或团队私有包）
- **Stylelint 17**：支持 CSS / Less / SCSS
- **代码格式化**：Prettier 3 / Oxfmt（选社区包且其自带格式化时可选择跳过，避免冲突）
- **Git 提交卡点**：Husky v9 + Lint-Staged + Commitlint
- **VS Code 集成**：保存自动修复与推荐插件

## 一键初始化 Vitest 测试环境

```bash
npx @f2e-spec-next/f2etest@latest
```

支持 `base`（Node）、`web`（happy-dom）、`react` 与 `preact` 四种预设，并自动清理旧 Jest 配置。
