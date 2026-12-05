---
'@f2e-spec-next/f2elint': minor
---

- `commitlint` 模板统一生成 `commitlint.config.mjs`（`export { default } from '@f2e-spec-next/commitlint-config'`）
- 新增可选的 `--cz` 参数及交互式提问，支持按需集成 `czg` 交互式提交（`pnpm commit`）
