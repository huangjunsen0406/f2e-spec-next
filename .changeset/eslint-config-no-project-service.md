---
'@f2e-spec-next/eslint-config': patch
---

移除 TypeScript 默认配置中的 `projectService: true` 强依赖（改用核心 `dot-notation` 规则并将类型运算校验交给 `tsc` / `vue-tsc`），彻底解决业务项目根目录 `vitest.config.ts` / `vite.config.ts` 等配置文件触发 `was not found by the project service` 报错的问题并显著提升 Lint 速度。
