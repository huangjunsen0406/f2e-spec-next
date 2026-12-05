import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'f2e-spec-next',
  description: '面向现代前端工程的编码规范与脚手架工具集',
  base: '/f2e-spec-next/',
  lang: 'zh-CN',
  themeConfig: {
    nav: [
      { text: '快速开始', link: '/guide/getting-started' },
      { text: 'Vue 3 规范', link: '/guide/vue3' },
      { text: '格式化协同', link: '/guide/formatting' },
      { text: '子包生态', link: '/packages/overview' },
    ],
    sidebar: [
      {
        text: '指南',
        items: [
          { text: '快速开始', link: '/guide/getting-started' },
          { text: 'Vue 3 组合式规范', link: '/guide/vue3' },
          { text: 'ESLint 与格式化解耦', link: '/guide/formatting' },
        ],
      },
      {
        text: '子包生态',
        items: [
          { text: '全部子包总览', link: '/packages/overview' },
          { text: 'CLI 脚手架详解', link: '/packages/cli' },
        ],
      },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/huangjunsen0406/f2e-spec-next' }],
  },
});
