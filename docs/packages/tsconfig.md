# `@f2e-spec-next/tsconfig`

面向现代前端与 Node.js 工程的 **TypeScript Strict** 共享配置预设包，提供 5 套按运行环境分层继承的 JSON 配置。

## 安装

```bash
pnpm add -D typescript @f2e-spec-next/tsconfig
```

## 5 套预设总览

| 导出路径                             | 继承链                   | 适用场景                      | 核心编译选项                                                                                                              |
| :----------------------------------- | :----------------------- | :---------------------------- | :------------------------------------------------------------------------------------------------------------------------ |
| `@f2e-spec-next/tsconfig/base.json`  | -                        | 通用底座                      | `target: "ES2022"`、`strict: true`、`isolatedModules: true`、`noUncheckedIndexedAccess: true`、`noImplicitOverride: true` |
| `@f2e-spec-next/tsconfig/node.json`  | `base.json`              | Node.js 纯 ESM 工具库 / CLI   | `module: "NodeNext"`、`moduleResolution: "NodeNext"`、`declaration: true`、`sourceMap: true`                              |
| `@f2e-spec-next/tsconfig/web.json`   | `base.json`              | Vite / Rsbuild / Webpack 应用 | `lib: ["ES2022", "DOM", "DOM.Iterable"]`、`module: "ESNext"`、`moduleResolution: "Bundler"`、`noEmit: true`               |
| `@f2e-spec-next/tsconfig/react.json` | `base.json` → `web.json` | React 18 / 19 应用            | `jsx: "react-jsx"`                                                                                                        |
| `@f2e-spec-next/tsconfig/vue.json`   | `base.json` → `web.json` | Vue 3 `<script setup>` 应用   | `jsx: "preserve"`、`verbatimModuleSyntax: true`、`moduleDetection: "force"`                                               |

## 使用示例

### React 应用

```json
{
  "extends": "@f2e-spec-next/tsconfig/react.json",
  "include": ["src"]
}
```

### Vue 3 应用（配合 `vue-tsc`）

```json
{
  "extends": "@f2e-spec-next/tsconfig/vue.json",
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.vue"]
}
```

在 `package.json` 中使用 `vue-tsc` 做类型检查：

```json
{
  "scripts": {
    "typecheck": "vue-tsc --noEmit"
  }
}
```

### Node.js ESM 库 / CLI

```json
{
  "extends": "@f2e-spec-next/tsconfig/node.json",
  "compilerOptions": {
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src"]
}
```

::: tip 关于 `noUncheckedIndexedAccess`
`base.json` 默认开启了 `noUncheckedIndexedAccess: true`：对数组或字典通过下标取值（如 `arr[0]`）时，类型会包含 `undefined`，在编译期提前拦截大量越界与空指针风险。如果存量项目一次性改造成本过高，可在业务 `tsconfig.json` 中临时覆盖为 `false` 并逐步收敛。
:::
