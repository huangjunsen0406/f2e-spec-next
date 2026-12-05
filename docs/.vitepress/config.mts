import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'f2e-spec-next',
  description: '面向现代前端工程的编码规范与脚手架工具集',
  base: '/f2e-spec-next/',
  lang: 'zh-CN',
  themeConfig: {
    nav: [
      { text: '快速开始', link: '/guide/getting-started' },
      { text: '子包总览', link: '/packages/overview' },
    ],
    sidebar: [
      {
        text: '指南',
        items: [{ text: '快速开始', link: '/guide/getting-started' }],
      },
      {
        text: '子包生态',
        items: [{ text: '全部子包说明', link: '/packages/overview' }],
      },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/huangjunsen0406/f2e-spec-next' }],
  },
});
