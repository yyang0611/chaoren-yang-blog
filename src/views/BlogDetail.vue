<template>
  <div class="blog-detail">
    <div class="container">
      <article v-if="post" class="article">
        <header class="article-header">
          <h1 class="article-title">{{ post.title }}</h1>
          <div class="article-meta">
            <span class="article-date">{{ post.date }}</span>
            <span class="article-category">{{ post.category }}</span>
            <div class="article-tags">
              <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div>
        </header>

        <div class="article-content" v-html="post.content"></div>

        <footer class="article-footer">
          <router-link to="/blog" class="back-btn">← 返回博客列表</router-link>
        </footer>
      </article>

      <div v-else class="not-found">
        <h2>文章未找到</h2>
        <router-link to="/blog" class="back-btn">返回博客列表</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { posts } from '../data/posts'

const route = useRoute()
const post = ref(null)

onMounted(() => {
  const postId = route.params.id
  post.value = posts.find(p => p.id === postId)
})
</script>

<style scoped>
.blog-detail {
  padding: 80px 24px;
  min-height: calc(100vh - 200px);
}

.container {
  max-width: 900px;
  margin: 0 auto;
}

.article {
  background: var(--bg-soft);
  border-radius: 16px;
  padding: 48px;
  border: 1px solid var(--border-color);
}

.article-header {
  margin-bottom: 48px;
  padding-bottom: 32px;
  border-bottom: 2px solid rgba(0, 212, 255, 0.2);
}

.article-title {
  font-size: 48px;
  font-weight: 900;
  margin-bottom: 24px;
  background: linear-gradient(90deg, #00d4ff, #ff00ff, #00ff88, #00d4ff);
  background-size: 300% 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradientShift 6s ease infinite;
  line-height: 1.2;
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  color: var(--text-secondary);
}

.article-date,
.article-category {
  font-size: 14px;
}

.article-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 16px;
  background: rgba(0, 212, 255, 0.1);
  color: #00d4ff;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid #00d4ff;
}

.article-content {
  line-height: 1.8;
  color: var(--text-color);
}

.article-content :deep(h2) {
  font-size: 32px;
  font-weight: 700;
  margin-top: 48px;
  margin-bottom: 24px;
  padding-bottom: 12px;
  border-bottom: 2px solid rgba(0, 212, 255, 0.2);
  color: var(--text-color);
}

.article-content :deep(h2::before) {
  content: '//';
  color: #00d4ff;
  margin-right: 12px;
  font-weight: 400;
  opacity: 0.6;
}

.article-content :deep(h3) {
  font-size: 24px;
  font-weight: 600;
  margin-top: 32px;
  margin-bottom: 16px;
  color: #00d4ff;
}

.article-content :deep(h3::before) {
  content: '>';
  margin-right: 8px;
  opacity: 0.6;
}

.article-content :deep(p) {
  margin-bottom: 16px;
  color: var(--text-secondary);
}

.article-content :deep(a) {
  color: #00d4ff;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.2s ease;
  position: relative;
}

.article-content :deep(a::after) {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(135deg, #00d4ff 0%, #00ff88 100%);
  transition: width 0.3s ease;
}

.article-content :deep(a:hover::after) {
  width: 100%;
}

.article-content :deep(pre) {
  background: var(--bg-color);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 12px;
  padding: 20px;
  margin: 24px 0;
  overflow-x: auto;
  position: relative;
}

.article-content :deep(pre::before) {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: linear-gradient(135deg, #00d4ff 0%, #00ff88 100%);
}

.article-content :deep(code) {
  font-family: 'Fira Code', 'JetBrains Mono', 'Consolas', monospace;
  font-size: 14px;
  line-height: 1.7;
  color: #00ff88;
}

.article-content :deep(ul),
.article-content :deep(ol) {
  margin: 16px 0;
  padding-left: 32px;
}

.article-content :deep(li) {
  margin-bottom: 8px;
  color: var(--text-secondary);
}

.article-content :deep(strong) {
  color: #00d4ff;
  font-weight: 600;
}

.article-footer {
  margin-top: 48px;
  padding-top: 32px;
  border-top: 2px solid rgba(0, 212, 255, 0.2);
}

.back-btn {
  display: inline-block;
  padding: 12px 24px;
  border-radius: 12px;
  background: transparent;
  color: #00d4ff;
  border: 2px solid #00d4ff;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.back-btn:hover {
  background: rgba(0, 212, 255, 0.1);
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
}

.not-found {
  text-align: center;
  padding: 80px 24px;
}

.not-found h2 {
  font-size: 36px;
  margin-bottom: 32px;
  color: var(--text-color);
}

@media (max-width: 768px) {
  .article {
    padding: 32px 24px;
  }

  .article-title {
    font-size: 32px;
  }

  .article-content :deep(h2) {
    font-size: 24px;
  }

  .article-content :deep(h3) {
    font-size: 20px;
  }
}
</style>
