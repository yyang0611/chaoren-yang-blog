<template>
  <div class="home">
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <h1 class="hero-title">超人羊</h1>
        <p class="hero-subtitle">前端开发 · AI 探索者</p>
        <p class="hero-tagline">分享前端技术与 AI 应用实践</p>
        <div class="hero-actions">
          <router-link to="/blog" class="btn btn-primary">开始阅读</router-link>
          <router-link to="/about" class="btn btn-secondary">关于我</router-link>
        </div>
      </div>
    </section>

    <section class="features">
      <div class="container">
        <div class="feature-grid">
          <div class="feature-card">
            <div class="feature-icon">🤖</div>
            <h3 class="feature-title">AI 技术探索</h3>
            <p class="feature-desc">深入研究 AI 应用，分享 Prompt 工程、大模型应用等实战经验</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">💻</div>
            <h3 class="feature-title">前端开发</h3>
            <p class="feature-desc">Vue、React 等现代前端框架的最佳实践与性能优化</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🛠️</div>
            <h3 class="feature-title">工具分享</h3>
            <p class="feature-desc">提升开发效率的工具、插件和工作流程</p>
          </div>
        </div>
      </div>
    </section>

    <section class="latest-posts">
      <div class="container">
        <h2 class="section-title">最新文章</h2>
        <div class="posts-grid">
          <article v-for="post in latestPosts" :key="post.id" class="post-card">
            <router-link :to="`/blog/${post.id}`" class="post-link">
              <h3 class="post-title">{{ post.title }}</h3>
              <p class="post-excerpt">{{ post.excerpt }}</p>
              <div class="post-meta">
                <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
                <span class="post-date">{{ post.date }}</span>
              </div>
            </router-link>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { posts } from '../data/posts'

const latestPosts = ref(posts.slice(0, 4))
</script>

<style scoped>
.home {
  width: 100%;
}

.hero {
  position: relative;
  min-height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 100px 24px;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 20% 50%, rgba(0, 212, 255, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(255, 0, 255, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 40% 20%, rgba(0, 255, 136, 0.1) 0%, transparent 50%);
  animation: float 20s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0); }
  33% { transform: translate(30px, -30px); }
  66% { transform: translate(-20px, 20px); }
}

.hero-content {
  position: relative;
  text-align: center;
  z-index: 1;
}

.hero-title {
  font-size: 72px;
  font-weight: 900;
  margin-bottom: 24px;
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

.hero-subtitle {
  font-size: 32px;
  font-weight: 600;
  margin-bottom: 16px;
  color: var(--text-color);
}

.hero-tagline {
  font-size: 20px;
  color: var(--text-secondary);
  margin-bottom: 48px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.btn {
  padding: 12px 32px;
  border-radius: 12px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transition: left 0.5s ease;
}

.btn:hover::before {
  left: 100%;
}

.btn-primary {
  background: linear-gradient(135deg, #00d4ff 0%, #00ff88 100%);
  color: white;
  border: none;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 30px rgba(0, 212, 255, 0.6);
}

.btn-secondary {
  background: transparent;
  color: #00d4ff;
  border: 2px solid #00d4ff;
}

.btn-secondary:hover {
  background: rgba(0, 212, 255, 0.1);
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
}

.features {
  padding: 80px 24px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
}

.feature-card {
  padding: 32px;
  border-radius: 16px;
  border: 1px solid var(--border-color);
  background: var(--bg-soft);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.05) 0%, transparent 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.feature-card:hover::before {
  opacity: 1;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 0 30px rgba(0, 212, 255, 0.4);
  border-color: #00d4ff;
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 16px;
  filter: drop-shadow(0 0 10px rgba(0, 212, 255, 0.5));
  animation: iconFloat 3s ease-in-out infinite;
}

@keyframes iconFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.feature-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 12px;
  background: linear-gradient(135deg, #00d4ff 0%, #00ff88 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.feature-desc {
  color: var(--text-secondary);
  line-height: 1.7;
}

.latest-posts {
  padding: 80px 24px;
  background: var(--bg-soft);
}

.section-title {
  font-size: 36px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 48px;
  background: linear-gradient(135deg, #00d4ff 0%, #00ff88 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

.post-card {
  border-radius: 16px;
  border: 1px solid var(--border-color);
  background: var(--bg-color);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.post-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #00d4ff, #ff00ff, #00ff88, #00d4ff);
  background-size: 300% 300%;
  animation: gradientShift 6s ease infinite;
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.post-card:hover::before {
  transform: scaleX(1);
}

.post-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 0 30px rgba(0, 212, 255, 0.4);
  border-color: #00d4ff;
}

.post-link {
  display: block;
  padding: 32px;
  text-decoration: none;
  color: inherit;
}

.post-title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 16px;
  color: var(--text-color);
}

.post-excerpt {
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: 20px;
}

.post-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.tag {
  display: inline-block;
  padding: 6px 16px;
  border-radius: 20px;
  background: rgba(0, 212, 255, 0.1);
  color: #00d4ff;
  font-size: 13px;
  font-weight: 600;
  border: 1px solid #00d4ff;
  transition: all 0.2s ease;
}

.tag:hover {
  background: linear-gradient(135deg, #00d4ff 0%, #00ff88 100%);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
}

.post-date {
  color: var(--text-secondary);
  font-size: 14px;
  margin-left: auto;
}

@media (max-width: 768px) {
  .hero {
    min-height: 500px;
    padding: 60px 24px;
  }

  .hero-title {
    font-size: 48px;
  }

  .hero-subtitle {
    font-size: 24px;
  }

  .hero-tagline {
    font-size: 16px;
  }

  .hero-actions {
    flex-direction: column;
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }

  .posts-grid {
    grid-template-columns: 1fr;
  }
}
</style>
