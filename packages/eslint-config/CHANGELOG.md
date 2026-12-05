# @f2e-spec-next/eslint-config

## 0.2.1

### Patch Changes

- 3f23223: 移除 TypeScript 默认配置中的 `projectService: true` 强依赖（改用核心 `dot-notation` 规则并将类型运算校验交给 `tsc` / `vue-tsc`），彻底解决业务项目根目录 `vitest.config.ts` / `vite.config.ts` 等配置文件触发 `was not found by the project service` 报错的问题并显著提升 Lint 速度。

## 0.2.0

### Minor Changes

- 2d8d39b: 新增 Vue 3 `<script setup lang="ts">` Flat Config 预设（`vue`），集成 `eslint-plugin-vue`、`vue-eslint-parser` 与 `typescript-eslint` 类型规则接管。
