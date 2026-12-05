# `@f2e-spec-next/commitlint-config`

基于 [Conventional Commits](https://www.conventionalcommits.org/) 的 **Commitlint 纯 ESM** 共享配置，默认放开 `subject-case` 限制，对中文提交描述原生友好。

## 安装

```bash
pnpm add -D @commitlint/cli @f2e-spec-next/commitlint-config
```

## 使用方式

在项目根目录创建 `commitlint.config.mjs`（或通过 `f2elint --commitlint` 自动配置）：

```js
export default {
  extends: ['@f2e-spec-next/commitlint-config'],
};
```

配合 Husky v9 在 `.husky/commit-msg` 中拦截不规范提交：

```sh
npx --no -- commitlint --edit "$1"
```

## 提交信息格式规范

```text
<type>(<scope>): <subject>

[可选 body]

[可选 footer]
```

### 允许的 `type` 类型（共 11 种）

本包同时导出 `COMMIT_TYPES` 常量数组，包含以下合法提交类型：

| `type`     | 说明                                              |
| :--------- | :------------------------------------------------ |
| `feat`     | 新增业务功能或特性                                |
| `fix`      | 修复 Bug                                          |
| `docs`     | 仅变更文档或注释                                  |
| `style`    | 不影响代码含义的格式调整（空格、分号、排版等）    |
| `refactor` | 代码重构（既不新增功能也不修复 Bug）              |
| `perf`     | 性能优化                                          |
| `test`     | 新增或修改单元测试 / 集成测试                     |
| `build`    | 构建系统或外部依赖变更（Vite / pnpm / Rollup 等） |
| `ci`       | CI/CD 配置文件或工作流脚本变更                    |
| `chore`    | 其他不修改源码或测试文件的杂项变更                |
| `revert`   | 回滚之前的某次提交                                |

## 核心规则与示例

- `type-empty` / `subject-empty`：`type` 与 `subject` 均不可为空；
- `type-case` / `scope-case`：`type` 与可选 `scope` 必须为小写字母；
- `subject-case: [0]`：不限制描述大小写，直接支持中文或包含专有名词（如 `Vue`、`ESLint`）的提交说明；
- `subject-full-stop`：标题末尾不能带英文句号 `.`；
- `header-max-length` / `body-max-line-length` / `footer-max-line-length`：单行长度不超过 `100` 个字符。

### 合规提交示例

```text
feat(eslint-config): 新增 Vue 3 script setup 组合式预设
fix(prettier-config): 修复 pnpm 严格模式下插件路径解析问题
docs(site): 完善 VitePress 子包参考文档与 FAQ
ci(release): 优化自动化发版流水线鉴权配置
```
