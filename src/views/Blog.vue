<template>
  <div class="blog">
    <div class="container">
      <h1 class="page-title">博客文章</h1>

      <div class="filter-bar">
        <button
          v-for="cat in categories"
          :key="cat"
          :class="['filter-btn', { active: selectedCategory === cat }]"
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div class="posts-list">
        <article v-for="post in filteredPosts" :key="post.id" class="post-card">
          <router-link :to="`/blog/${post.id}`" class="post-link">
            <h2 class="post-title">{{ post.title }}</h2>
            <p class="post-excerpt">{{ post.excerpt }}</p>
            <div class="post-meta">
              <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
              <span class="post-date">{{ post.date }}</span>
            </div>
          </router-link>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { posts } from '../data/posts'

const selectedCategory = ref('全部')
const categories = ref(['全部', 'AI技术', '前端开发', '工具分享'])

const filteredPosts = computed(() => {
  if (selectedCategory.value === '全部') {
    return posts
  }
  return posts.filter(post => post.category === selectedCategory.value)
})
</script>

<style scoped>
.blog {
  padding: 80px 24px;
  min-height: calc(100vh - 200px);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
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

.filter-bar {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-bottom: 48px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 10px 24px;
  border-radius: 24px;
  border: 1px solid rgba(0, 212, 255, 0.3);
  background: transparent;
  color: var(--text-color);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-btn:hover {
  border-color: #00d4ff;
  background: rgba(0, 212, 255, 0.1);
  transform: translateY(-2px);
}

.filter-btn.active {
  background: linear-gradient(135deg, #00d4ff 0%, #00ff88 100%);
  color: white;
  border-color: transparent;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
}

.posts-list {
  display: grid;
  gap: 24px;
}

.post-card {
  border-radius: 16px;
  border: 1px solid var(--border-color);
  background: var(--bg-soft);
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
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 16px;
  color: var(--text-color);
}

.post-excerpt {
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: 20px;
  font-size: 16px;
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
  .page-title {
    font-size: 36px;
  }

  .post-title {
    font-size: 24px;
  }
}
</style>
