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

- ESLint 9 Flat Config（`base` / `react`）
- Stylelint 17（支持 CSS / Less / SCSS）
- 代码格式化工具（Prettier 3 或 Oxfmt）
- Husky v9 + Lint-Staged + Commitlint 提交卡点
- VS Code 保存自动格式化与推荐扩展

## 一键初始化 Vitest 测试环境

```bash
npx @f2e-spec-next/f2etest@latest
```

支持 `base`（Node）、`web`（happy-dom）、`react` 与 `preact` 四种预设，并自动清理旧 Jest 配置。
