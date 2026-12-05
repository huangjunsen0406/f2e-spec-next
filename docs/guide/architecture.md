# 架构与设计理念

`f2e-spec-next` 是一套面向现代前端工程的规范与脚手架工具集，参考现代工程化最佳实践从零构建。相比上一代重封装、兼顾十年前生态的规范方案，我们在架构上做出了四个核心取舍。

## 1. 轻量化声明式脚手架 vs 重型黑盒 Lint 引擎

传统的编码规范 CLI 往往会在内部二次封装 ESLint / Stylelint / Markdownlint 的 Node API，并要求业务团队日常执行 `xxx-lint scan` / `xxx-lint fix`。这种模式存在明显的长期痛点：

- 上游工具一旦大版本升级（如 ESLint 8 → 9 Flat Config、Stylelint 15 → 17），黑盒 CLI 极易崩溃或被迫锁死旧版本；
- 业务侧排查单个规则报错时，难以判断问题出在配置还是 CLI 包装层；
- 与编辑器插件（VS Code ESLint / Stylelint / Prettier）行为割裂。

`f2e-spec-next` 的 **`@f2e-spec-next/f2elint`** 与 **`@f2e-spec-next/f2etest`** 回归**纯初始化器定位**：

- 基于 **`init-roll`** 声明式合并模板（自动安全合并 `package.json`、`.vscode/settings.json`、`.vscode/extensions.json`，清理历史 `.eslintrc.*` / `.stylelintrc.*` / `jest.config.*` 冗余文件）；
- 初始化完成后，业务项目日常开发与 CI **直接调用原生 `eslint`、`stylelint`、`prettier` / `oxfmt`、`vitest`**，零黑盒、零升级锁定。

## 2. 职责彻底解耦：ESLint 管质量，Formatter 管排版

过去常有人用 `eslint-plugin-prettier` 把 Prettier 塞进 ESLint 里运行，但这已经被 ESLint、Prettier 与 Vue 官方团队共同否决。

在本体系中：

- **ESLint** 专注语法正确性、类型安全、框架范式（React Hooks / Vue 3 `<script setup>`）与潜在 Bug；
- **Prettier 3** 或 **Oxfmt**（Oxc Rust 高性能格式化器）专注缩进、引号、换行、尾逗号与 `package.json` 字段排序；
- **`eslint-config-prettier/flat`** 挂载在 `eslint.config.mjs` 数组末尾，关闭所有可能产生冲突的排版规则；
- **Stylelint 17** 仅保留样式语义与防错规则，不再干涉缩进、引号等排版细节。

详见 [ESLint 与格式化解耦](/guide/formatting)。

## 3. 内置精选预设 + 开放社区生态

团队内部不同业务线往往有差异化的偏好：

- 大多数业务项目需要开箱即用的稳定规范，可以直接选用内置的 `@f2e-spec-next/eslint-config`（`react` / `vue` / `base`）；
- 部分前沿项目或个人开源库更偏好 `@antfu/eslint-config`、`@sxzz/eslint-config` 或公司私有规则包。

因此 `f2elint` 提供了 **`--template custom --eslint-pkg <pkg>`** 模式，自动生成兼容工厂函数与数组导出的 `eslint.config.mjs` 骨架，并依然复用本体系的 Stylelint、Git 卡点、VS Code 集成与快捷代码片段能力，不把用户绑定死在单一 ESLint 规则包上。

## 4. 纯现代 Monorepo 工程基线

整个仓库本身就是这套规范的「零号示范项目」，所有子包与文档站都经过自身规范全量自检：

| 维度         | 选型                         | 说明                                                                |
| :----------- | :--------------------------- | :------------------------------------------------------------------ |
| **运行时**   | Node.js `>= 20.19.0`         | 原生支持现代 ESM 互操作与最新工具链                                 |
| **模块格式** | 纯 ESM（`"type": "module"`） | 告别双格式 CJS/ESM 打包复杂性与解析陷阱                             |
| **包管理**   | pnpm Workspace               | 高效硬链接、严格依赖隔离、`workspace:^` 内部联调                    |
| **类型系统** | TypeScript 5.8+ Strict       | 全量开启 `strict`、`noUncheckedIndexedAccess`、`noImplicitOverride` |
| **测试框架** | Vitest                       | 原生 ESM 与 TypeScript 支持，秒级单测反馈                           |
| **版本发布** | Changesets + GitHub Actions  | 自动化变更日志、语义化版本升级与 `@f2e-spec-next/*` 批量发版        |
| **文档站**   | VitePress + GitHub Pages     | 自动化构建部署，内置本地全文搜索                                    |

## 仓库目录结构

```text
f2e-spec-next/
├── packages/
│   ├── eslint-config/        # ESLint 9+ Flat Config（base / react / vue）
│   ├── stylelint-config/     # Stylelint 17+（CSS / Less / SCSS / Vue SFC）
│   ├── prettier-config/      # Prettier 3 + prettier-plugin-packagejson
│   ├── oxfmt-config/         # Oxfmt（Rust 高性能格式化）
│   ├── tsconfig/             # TypeScript 共享预设（base / node / web / react / vue）
│   ├── commitlint-config/    # Commitlint 规范（友好支持中文描述）
│   ├── markdownlint-config/  # Markdownlint 文档规范
│   ├── f2elint/              # 代码规范一键初始化 CLI
│   └── f2etest/              # Vitest 测试环境一键初始化 CLI
├── docs/                     # VitePress 文档站
└── .github/workflows/        # CI、自动发版、文档部署流水线
```
