# @f2e-spec-next/commitlint-config

面向现代前端工程的 Commitlint 共享配置（纯 ESM），遵循 Conventional Commits 规范并友好支持中文提交描述。

## 安装

```bash
pnpm add -D @commitlint/cli @f2e-spec-next/commitlint-config
```

## 使用

在 `package.json` 中声明：

```json
{
  "commitlint": {
    "extends": ["@f2e-spec-next/commitlint-config"]
  }
}
```
