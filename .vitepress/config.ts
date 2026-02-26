import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '超人羊',
  description: '前端开发 · AI 探索者',
  lang: 'zh-CN',

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '博客', link: '/posts/' },
      { text: '归档', link: '/archive' },
      { text: '关于', link: '/about' }
    ],

    sidebar: {
      '/posts/': [
        {
          text: 'AI 技术',
          items: [
            { text: 'AI Prompt 实战指南', link: '/posts/2024/ai-prompt-guide' },
          ]
        },
        {
          text: '前端开发',
          items: [
            { text: 'Vue 3 最佳实践', link: '/posts/2024/vue3-best-practices' },
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com' }
    ],

    search: {
      provider: 'local'
    },

    footer: {
      message: '用心分享技术与思考',
      copyright: 'Copyright © 2024-present 超人羊'
    }
  },

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }]
  ]
})
