# @f2e-spec-next/commitlint-config

面向现代前端工程的 Commitlint 共享配置（纯 ESM），遵循 Conventional Commits 规范、原生友好支持中文提交描述，并内置 `czg` / `cz-git` 中文交互式 `prompt` 配置。

## 安装

```bash
pnpm add -D @commitlint/cli @f2e-spec-next/commitlint-config

# 如需交互式提交（pnpm commit），可选安装 czg：
pnpm add -D czg
```

## 使用

在项目根目录创建 `commitlint.config.mjs`（`commitlint` 与 `czg` 共用同一份配置）：

```js
export { default } from '@f2e-spec-next/commitlint-config';
```

如需自定义覆写（例如开启提交 Emoji）：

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
