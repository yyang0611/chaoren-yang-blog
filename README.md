# 超人羊的个人博客

> 前端开发 · AI 探索者

## 简介

这是一个基于 VitePress 构建的个人技术博客，专注于分享前端开发和 AI 应用相关的技术内容。

## 特性

- ✨ 现代化的赛博朋克科技风格 UI
- 🚀 基于 VitePress 构建，性能优异
- 📝 Markdown 写作，简单高效
- 🎨 响应式设计，支持深色模式
- 🔍 全站搜索功能
- 🏷️ 文章分类和标签系统

## 技术栈

- VitePress 1.6.4
- Vue 3
- TypeScript
- CSS3 动画效果

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## 项目结构

```
chaoren-yang-blog/
├── .vitepress/          # VitePress 配置
│   ├── config.ts        # 站点配置
│   └── theme/           # 自定义主题
├── posts/               # 文章目录
│   └── 2024/           # 按年份组织
├── public/              # 静态资源
├── index.md             # 首页
├── about.md             # 关于页面
└── archive.md           # 归档页面
```

## 添加新文章

在 `posts/` 目录下创建 Markdown 文件，使用 frontmatter 定义元数据：

```markdown
---
title: 文章标题
date: 2024-12-15
tags: [标签1, 标签2]
category: 分类名称
---

# 文章内容
```

## 部署

可以部署到以下平台：

- GitHub Pages
- Vercel
- Netlify
- Gitee Pages

## 许可证

ISC

## 作者

超人羊
