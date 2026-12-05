---
'@f2e-spec-next/f2elint': patch
---

修复模板中 `@f2e-spec-next/*` 依赖使用 `^0.1.0` 导致 SemVer `0.x` 无法解析至 `0.2.0+` 的问题，统一改为 `>=0.2.0 <1.0.0`（`oxfmt-config` 为 `>=0.1.0 <1.0.0`）。
