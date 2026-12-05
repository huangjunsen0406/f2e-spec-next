# `@f2e-spec-next/f2etest`

面向现代前端项目的 Vitest 单元测试环境一键初始化 CLI。支持 5 种框架与运行环境预设，自动合并脚本与依赖，并清理旧版 Jest 配置文件。

## 快速使用

### 交互式引导（推荐）

```bash
npx @f2e-spec-next/f2etest@latest
```

### 非交互式命令

```bash
# Node / 工具库项目
npx @f2e-spec-next/f2etest@latest . --template base

# Web DOM 项目（happy-dom + @testing-library/dom）
npx @f2e-spec-next/f2etest@latest . --template web

# React 项目
npx @f2e-spec-next/f2etest@latest . --template react

# Vue 3 项目
npx @f2e-spec-next/f2etest@latest . --template vue

# Preact 项目
npx @f2e-spec-next/f2etest@latest . --template preact
```

## 五种预设对比

| 模板名   | 测试运行环境 | 自动安装的核心测试依赖                                                                      |
| :------- | :----------- | :------------------------------------------------------------------------------------------ |
| `base`   | `node`       | `vitest`、`@vitest/coverage-v8`、`@vitest/ui`                                               |
| `web`    | `happy-dom`  | `base` + `happy-dom`、`@testing-library/dom`、`@testing-library/user-event`                 |
| `react`  | `happy-dom`  | `web` + `@testing-library/react`                                                            |
| `vue`    | `happy-dom`  | `web` + `@vitejs/plugin-vue`、`@vue/test-utils`（`vitest.config.ts` 自动注册 `vue()` 插件） |
| `preact` | `happy-dom`  | `web` + `@testing-library/preact`                                                           |

## 自动生成的配置与脚本

### `package.json` 脚本

```json
{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage",
    "test:ui": "vitest --ui"
  }
}
```

### `vitest.config.ts` 示例（以 `vue` 模板为例）

```ts
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [vue()],
  test: {
    coverage: {
      include: ['src'],
    },
    environment: 'happy-dom',
    globals: true,
  },
});
```

### 自动迁移清理

如果目标项目此前使用 Jest，`f2etest` 会自动删除残留的 `jest.config.js`、`jest.config.ts`、`jest.config.json` 并合并推荐的 VS Code Vitest 扩展，平滑完成向 Vitest 的迁移。

## Node API 调用

```ts
import f2etest from '@f2e-spec-next/f2etest';

await f2etest('./my-app', {
  template: 'react',
});
```
