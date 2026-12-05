# @f2e-spec-next/eslint-config

面向现代前端工程的 ESLint 9+ Flat Config 共享配置（纯 ESM），开箱支持 JavaScript、TypeScript、React 与 **Vue 3（`<script setup lang="ts">`）**。

## 安装

```bash
pnpm add -D eslint @f2e-spec-next/eslint-config
```

## 使用

在项目根目录创建 `eslint.config.mjs`：

```js
import { base } from '@f2e-spec-next/eslint-config';
// React 项目：import { react } from '@f2e-spec-next/eslint-config';
// Vue 3 项目：import { vue } from '@f2e-spec-next/eslint-config';

export default [...base];
```

搭配 Prettier 或 Oxfmt 使用时，推荐在末尾追加 `eslint-config-prettier/flat` 关闭冲突的排版规则（官方推荐解耦方案）：

```js
import { vue } from '@f2e-spec-next/eslint-config';
import skipFormatting from 'eslint-config-prettier/flat';

export default [...vue, skipFormatting];
```
