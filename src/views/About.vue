<template>
  <div class="about">
    <div class="container">
      <div class="about-card">
        <h1 class="page-title">关于我</h1>

        <section class="intro">
          <h2>👋 你好，我是超人羊</h2>
          <p>一名热爱技术的前端开发工程师，专注于现代 Web 开发和 AI 应用探索。</p>
        </section>

        <section class="skills">
          <h2>💼 技能栈</h2>

          <div class="skill-category">
            <h3>前端开发</h3>
            <div class="skill-tags">
              <span class="skill-tag">Vue 3</span>
              <span class="skill-tag">React</span>
              <span class="skill-tag">Nuxt</span>
              <span class="skill-tag">Next.js</span>
              <span class="skill-tag">TypeScript</span>
              <span class="skill-tag">JavaScript</span>
              <span class="skill-tag">Vite</span>
              <span class="skill-tag">Webpack</span>
              <span class="skill-tag">Tailwind CSS</span>
              <span class="skill-tag">UnoCSS</span>
            </div>
          </div>

          <div class="skill-category">
            <h3>AI 应用</h3>
            <div class="skill-tags">
              <span class="skill-tag">Prompt Engineering</span>
              <span class="skill-tag">AI 辅助开发</span>
              <span class="skill-tag">大模型应用集成</span>
            </div>
          </div>
        </section>

        <section class="focus">
          <h2>🎯 关注领域</h2>
          <ul>
            <li>前端工程化</li>
            <li>性能优化</li>
            <li>AI 工具应用</li>
            <li>开发效率提升</li>
          </ul>
        </section>

        <section class="blog-content">
          <h2>📝 博客内容</h2>
          <p>在这里，我会分享：</p>
          <ul>
            <li>前端开发的实战经验</li>
            <li>AI 工具的使用技巧</li>
            <li>开发效率提升的方法</li>
            <li>技术学习的心得体会</li>
          </ul>
        </section>

        <section class="contact">
          <h2>📫 联系方式</h2>
          <div class="contact-links">
            <a href="https://github.com" target="_blank" class="contact-link">
              <span class="icon">💻</span>
              <span>GitHub</span>
            </a>
            <a href="mailto:contact@example.com" class="contact-link">
              <span class="icon">📧</span>
              <span>Email</span>
            </a>
            <a href="https://twitter.com" target="_blank" class="contact-link">
              <span class="icon">🐦</span>
              <span>Twitter</span>
            </a>
          </div>
        </section>

        <section class="motto">
          <h2>🌟 座右铭</h2>
          <blockquote>
            保持好奇，持续学习，用技术创造价值。
          </blockquote>
        </section>

        <div class="thanks">
          <p>感谢你的访问，希望这里的内容对你有所帮助！</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about {
  padding: 80px 24px;
  min-height: calc(100vh - 200px);
}

.container {
  max-width: 900px;
  margin: 0 auto;
}

.about-card {
  background: var(--bg-soft);
  border-radius: 16px;
  padding: 48px;
  border: 1px solid var(--border-color);
}

.page-title {
  font-size: 48px;
  font-weight: 900;
  text-align: center;
  margin-bottom: 48px;
  background: linear-gradient(90deg, #00d4ff, #ff00ff, #00ff88, #00d4ff);
  background-size: 300% 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradientShift 6s ease infinite;
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

section {
  margin-bottom: 48px;
}

section h2 {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 24px;
  color: var(--text-color);
}

section h3 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 16px;
  color: #00d4ff;
}

section p {
  line-height: 1.8;
  color: var(--text-secondary);
  margin-bottom: 16px;
}

section ul {
  list-style: none;
  padding: 0;
}

section li {
  padding: 8px 0;
  padding-left: 24px;
  position: relative;
  color: var(--text-secondary);
  line-height: 1.8;
}

section li::before {
  content: '▹';
  position: absolute;
  left: 0;
  color: #00d4ff;
  font-weight: bold;
}

.skill-category {
  margin-bottom: 32px;
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.skill-tag {
  display: inline-block;
  padding: 8px 16px;
  border-radius: 20px;
  background: rgba(0, 212, 255, 0.1);
  color: #00d4ff;
  font-size: 14px;
  font-weight: 600;
  border: 1px solid #00d4ff;
  transition: all 0.3s ease;
}

.skill-tag:hover {
  background: linear-gradient(135deg, #00d4ff 0%, #00ff88 100%);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
}

.contact-links {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.contact-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 12px;
  background: transparent;
  border: 2px solid #00d4ff;
  color: #00d4ff;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.contact-link:hover {
  background: rgba(0, 212, 255, 0.1);
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
}

.contact-link .icon {
  font-size: 20px;
}

blockquote {
  padding: 24px;
  border-left: 4px solid #00d4ff;
  background: var(--bg-color);
  border-radius: 0 12px 12px 0;
  font-style: italic;
  color: var(--text-secondary);
  font-size: 18px;
  line-height: 1.8;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.2);
}

.thanks {
  text-align: center;
  padding-top: 32px;
  border-top: 2px solid rgba(0, 212, 255, 0.2);
}

.thanks p {
  font-size: 16px;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .about-card {
    padding: 32px 24px;
  }

  .page-title {
    font-size: 36px;
  }

  section h2 {
    font-size: 24px;
  }

  .contact-links {
    flex-direction: column;
  }

  .contact-link {
    justify-content: center;
  }
}
</style>
