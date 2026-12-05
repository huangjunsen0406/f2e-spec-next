import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'f2e-spec-next',
  description: '面向现代前端工程的编码规范与脚手架工具集',
  base: '/f2e-spec-next/',
  lang: 'zh-CN',
  lastUpdated: true,

  themeConfig: {
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档',
          },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },

    nav: [
      { text: '首页', link: '/' },
      { text: '快速开始', link: '/guide/getting-started' },
      { text: '规范包矩阵', link: '/packages/overview' },
      { text: '架构理念', link: '/guide/architecture' },
    ],

    sidebar: [
      {
        text: '快速上手',
        items: [
          { text: '快速开始', link: '/guide/getting-started' },
          { text: '架构与设计理念', link: '/guide/architecture' },
          { text: 'Vue 3 组合式规范', link: '/guide/vue3' },
          { text: 'ESLint 与格式化解耦', link: '/guide/formatting' },
          { text: '常见问题 (FAQ)', link: '/guide/faq' },
        ],
      },
      {
        text: '规范包矩阵',
        items: [
          { text: '全部子包总览', link: '/packages/overview' },
          { text: 'f2elint（规范初始化 CLI）', link: '/packages/f2elint' },
          { text: 'f2etest（Vitest 初始化 CLI）', link: '/packages/f2etest' },
          { text: 'eslint-config', link: '/packages/eslint-config' },
          { text: 'stylelint-config', link: '/packages/stylelint-config' },
          { text: 'prettier-config', link: '/packages/prettier-config' },
          { text: 'oxfmt-config', link: '/packages/oxfmt-config' },
          { text: 'tsconfig', link: '/packages/tsconfig' },
          { text: 'commitlint-config', link: '/packages/commitlint-config' },
          { text: 'markdownlint-config', link: '/packages/markdownlint-config' },
        ],
      },
    ],

    outline: {
      label: '页面导航',
      level: [2, 3],
    },

    docFooter: {
      prev: '上一页',
      next: '下一页',
    },

    lastUpdated: {
      text: '最后更新于',
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/huangjunsen0406/f2e-spec-next' }],

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026-present Huangjunsen',
    },
  },
});
