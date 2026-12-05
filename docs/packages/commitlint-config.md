# `@f2e-spec-next/commitlint-config`

基于 [Conventional Commits](https://www.conventionalcommits.org/) 的 **Commitlint 纯 ESM** 共享配置，默认放开 `subject-case` 限制，对中文提交描述原生友好，并内置 `czg` / `cz-git` 中文交互式提交引导（`prompt`）。

## 安装

```bash
pnpm add -D @commitlint/cli @f2e-spec-next/commitlint-config

# 可选：搭配 czg 获得交互式提交（pnpm commit）
pnpm add -D czg
```

## 使用方式

在项目根目录创建 `commitlint.config.mjs`（`f2elint --commitlint` 或 `--cz` 会自动生成）：

```js
export { default } from '@f2e-spec-next/commitlint-config';
```

::: tip 为什么推荐 `export { default }` 而不是 `extends`？
`commitlint` 会递归解析 `extends`，但 `czg` / `cz-git` 只读取顶层的 `prompt` 字段。使用一行 `export { default } from '@f2e-spec-next/commitlint-config'` 可以让 `commitlint` 与 `czg` 共用同一份配置，零重复维护。
:::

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

## 可选搭配 `czg` 交互式提交

本包内置了 `COMMIT_PROMPT`（中文交互提示、与上述 11 种 `type` 完全对齐，默认 `useEmoji: false` 以保持标准 Conventional Commits 兼容）。

安装 `czg` 并在 `package.json` 添加脚本即可通过 `pnpm commit` 启动交互式提交：

```json
{
  "scripts": {
    "commit": "czg"
  }
}
```

如需开启提交 Emoji，只需在 `commitlint.config.mjs` 中覆写一行：

```js
import config from '@f2e-spec-next/commitlint-config';

export default {
  ...config,
  prompt: {
    ...config.prompt,
    useEmoji: true,
  },
};
```
