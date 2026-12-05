---
layout: home

hero:
  name: f2e-spec-next
  text: 前端编码规范工程化
  tagline: 一站式接入 ESLint 9 Flat Config、Stylelint 17、Prettier 3 / Oxfmt、TypeScript Strict、Vitest 与 Vue 3 组合式规范
  actions:
    - theme: brand
      text: 快速开始 →
      link: /guide/getting-started
    - theme: alt
      text: 架构理念
      link: /guide/architecture

features:
  - icon: 🚀
    title: 轻量声明式脚手架
    details: 提供 f2elint 与 f2etest 一键初始化 CLI，基于 init-roll 声明式合并配置；日常检查直接运行原生工具链，零黑盒心智负担。
  - icon: ⚡
    title: 拥抱 Flat Config 与开放生态
    details: 全量基于 ESLint 9+ Flat Config，内置 React / Vue 3 / Base 三套预设，同时支持一键接入任意社区 ESLint 包（如 @antfu/eslint-config）。
  - icon: 💚
    title: Vue 3 全链路组合式支持
    details: 深度覆盖 &lt;script setup lang="ts"&gt; 范式、Stylelint 17（postcss-html / :deep() / v-bind()）、vue-tsc 类型检查与 Vitest 单测模板。
  - icon: 🎨
    title: 官方推荐的格式化解耦
    details: ESLint 专注代码质量，Prettier 3 或 Oxfmt 专注排版，通过 eslint-config-prettier/flat 彻底消除规则冲突与满屏红线。
  - icon: 🧩
    title: VS Code 合规快捷片段
    details: 初始化时可按需多选写入 Vue 3（vbase 等）与 React（rfc / rfcp / rhook 等）快捷代码片段，开箱即符合团队 lint 规范。
  - icon: 📦
    title: 现代纯 ESM Monorepo
    details: 基于 Node >= 20.19、纯 ESM、pnpm Workspace、TypeScript Strict、Vitest 与 Changesets 构建，9 个子包均可独立按需安装。
---
