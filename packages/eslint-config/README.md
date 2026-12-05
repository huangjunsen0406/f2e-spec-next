# @f2e-spec-next/eslint-config

面向现代前端工程的 ESLint 9+ Flat Config 共享配置（纯 ESM），开箱支持 JavaScript、TypeScript 与 React。

## 安装

```bash
pnpm add -D eslint @f2e-spec-next/eslint-config
```

## 使用

在项目根目录创建 `eslint.config.mjs`：

```js
import { base } from '@f2e-spec-next/eslint-config';
// React 项目请使用：
// import { react } from '@f2e-spec-next/eslint-config';

export default [...base];
```

如需搭配 Prettier 使用，推荐在末尾追加 `eslint-plugin-prettier/recommended` 关闭冲突的排版规则：

```js
import { react } from '@f2e-spec-next/eslint-config';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

export default [...react, prettierRecommended];
```
