# @f2e-spec-next/oxfmt-config

基于 [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) 的共享代码格式化配置（纯 ESM），规则风格与 `@f2e-spec-next/prettier-config` 保持一致，并内置导入排序与 `package.json` 排序能力。

## 安装

```bash
pnpm add -D oxfmt @f2e-spec-next/oxfmt-config
```

## 使用

在项目根目录创建 `oxfmt.config.ts`：

```ts
import config from '@f2e-spec-next/oxfmt-config';

export default config;
```
