# @f2e-spec-next/tsconfig

面向现代前端与 Node.js 工程的 TypeScript 共享配置预设，提供以下 4 套开箱即用的模板：

- `@f2e-spec-next/tsconfig/base.json`：通用严格基础配置（ES2022 + strict）
- `@f2e-spec-next/tsconfig/node.json`：Node.js 纯 ESM 库/服务配置（`NodeNext` + `.d.ts`）
- `@f2e-spec-next/tsconfig/web.json`：现代前端打包器项目配置（`Bundler` + `DOM` + `noEmit`）
- `@f2e-spec-next/tsconfig/react.json`：React 项目配置（继承 `web.json` + `react-jsx`）
- `@f2e-spec-next/tsconfig/vue.json`：Vue 3 项目配置（继承 `web.json` + `preserve` JSX + `verbatimModuleSyntax`，配合 `vue-tsc --noEmit`）

## 安装

```bash
pnpm add -D typescript @f2e-spec-next/tsconfig
```

## 使用

在项目根目录 `tsconfig.json` 中继承：

```json
{
  "extends": "@f2e-spec-next/tsconfig/react.json",
  "include": ["src"]
}
```
