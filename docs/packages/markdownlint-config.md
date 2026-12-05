# `@f2e-spec-next/markdownlint-config`

面向现代前端文档与开源项目 README 的 **Markdownlint** 静态 JSON 共享配置。

## 安装

```bash
pnpm add -D markdownlint-cli2 @f2e-spec-next/markdownlint-config
```

## 使用方式

在项目根目录创建 `.markdownlint.json`：

```json
{
  "extends": "@f2e-spec-next/markdownlint-config"
}
```

或在 `package.json` 中配合 `markdownlint-cli2` 使用：

```json
{
  "scripts": {
    "lint:md": "markdownlint-cli2 \"**/*.md\" \"!node_modules\""
  }
}
```

## 核心规则说明

本配置基于 Markdownlint 默认规则集（`"default": true`），针对技术文档场景做了务实调优：

| 规则                   | 配置值                     | 说明                                                           |
| :--------------------- | :------------------------- | :------------------------------------------------------------- |
| `ul-style`             | `{ "style": "dash" }`      | 无序列表统一使用 `-`，禁止混用 `*` 与 `+`                      |
| `no-trailing-spaces`   | `{ "br_spaces": 0 }`       | 禁止行尾多余空格                                               |
| `fenced-code-language` | `true`                     | 代码块必须显式声明语言标识（如 `ts`、`bash`、`json`、`text`）  |
| `line-length`          | `false`                    | 关闭单行长度限制，避免中文段落与长 URL / 表格被误报            |
| `no-inline-html`       | `false`                    | 允许在文档中按需使用内联 HTML（适配 VitePress 与徽章排版）     |
| `no-duplicate-heading` | `false`                    | 允许不同章节下存在同名子标题（如多个子包下的「安装」「使用」） |
| `proper-names`         | 内置 44 个常见技术专有名词 | 规范正文大小写（代码块内不校验 `code_blocks: false`）          |

### 内置校验的常见专有名词

包含 `JavaScript`、`TypeScript`、`HTML`、`CSS`、`Less`、`Sass`、`SCSS`、`JSON`、`DOM`、`HTTP`、`HTTPS`、`WebSocket`、`ECMAScript`、`React`、`Vue`、`Preact`、`Node.js`、`npm`、`pnpm`、`Yarn`、`Vite`、`Vitest`、`ESLint`、`Stylelint`、`Prettier`、`Oxfmt`、`Commitlint`、`Markdown`、`GitHub`、`GitLab`、`Chrome`、`Firefox`、`Safari`、`Android`、`iOS`、`Windows`、`macOS`、`Linux`、`URL`、`URI`、`API`、`CLI`、`ESM`、`Visual Studio Code`。
