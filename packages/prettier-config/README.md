# @f2e-spec-next/prettier-config

面向现代前端工程的 Prettier 3 共享配置（纯 ESM），内置 `prettier-plugin-packagejson` 自动规范化 `package.json` 字段顺序。

## 安装

```bash
pnpm add -D prettier @f2e-spec-next/prettier-config
```

## 使用

在 `package.json` 中直接声明：

```json
{
  "prettier": "@f2e-spec-next/prettier-config"
}
```

或在 `prettier.config.mjs` 中扩展覆盖：

```js
import prettierConfig from '@f2e-spec-next/prettier-config';

export default {
  ...prettierConfig,
  printWidth: 120,
};
```
