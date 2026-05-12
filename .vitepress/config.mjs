import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'AI 学习指南',
  description: '零基础搞懂 AI——公司、模型、工具，免费看完就能跟人聊 AI',
  lang: 'zh-CN',
  head: [['link', { rel: 'icon', href: '/favicon.ico' }]],

  server: {
    host: '0.0.0.0',
    port: 5000
  },

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: 'AI常识', link: '/ai-basics/' },
      { text: '牛马AI', link: '/niuma/' },
      { text: 'Skill教程', link: '/skills/' },
      { text: '付费课程', link: '/premium/' },
    ],

    sidebar: {
      '/ai-basics/': [
        {
          text: '🧠 AI 常识扫盲',
          items: [
            { text: '总览', link: '/ai-basics/' },
            { text: 'ChatGPT（OpenAI）', link: '/ai-basics/chatgpt' },
            { text: 'Claude（Anthropic）', link: '/ai-basics/claude' },
            { text: 'DeepSeek（深度求索）', link: '/ai-basics/deepseek' },
            { text: '豆包（字节跳动）', link: '/ai-basics/doubao' },
            { text: '其他公司一览', link: '/ai-basics/others' },
            { text: '基础概念词典', link: '/ai-basics/concepts' },
            { text: 'Skill 文件结构', link: '/ai-basics/skill-structure' },
          ]
        }
      ],
      '/niuma/': [
        {
          text: '🐮 牛马AI 教程',
          items: [
            { text: '牛马AI 是什么', link: '/niuma/' },
            { text: '安装与配置', link: '/niuma/install' },
            { text: '基础功能', link: '/niuma/basics' },
            { text: '进阶技巧', link: '/niuma/advanced' },
          ]
        }
      ],
      '/skills/': [
        {
          text: '🔧 Skill 教程',
          items: [
            { text: '什么是 Skill', link: '/skills/' },
            { text: '内置 Skill 用法', link: '/skills/builtin' },
            { text: '安装第三方 Skill', link: '/skills/install' },
            { text: '精选 Skill 推荐', link: '/skills/recommended' },
          ]
        }
      ],
      '/premium/': [
        {
          text: '🎬 付费课程',
          items: [
            { text: '即将上线', link: '/premium/' },
          ]
        }
      ]
    },

    search: {
      provider: 'local'
    },

    footer: {
      message: '用 AI 打破信息差',
      copyright: 'Copyright © 2026 张中天'
    }
  }
})
