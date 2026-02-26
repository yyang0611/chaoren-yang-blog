<template>
  <div class="archive">
    <div class="container">
      <h1 class="page-title">归档</h1>

      <section class="timeline">
        <h2 class="year-title">2024 年</h2>

        <div class="month-group">
          <h3 class="month-title">12 月</h3>
          <div class="post-list">
            <router-link
              v-for="post in posts.filter(p => p.date.startsWith('2024-12'))"
              :key="post.id"
              :to="`/blog/${post.id}`"
              class="archive-item"
            >
              <span class="post-date">{{ post.date }}</span>
              <span class="post-title">{{ post.title }}</span>
              <div class="post-tags">
                <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
              </div>
            </router-link>
          </div>
        </div>
      </section>

      <section class="categories">
        <h2 class="section-title">按分类浏览</h2>
        <div class="category-list">
          <div v-for="category in categories" :key="category" class="category-group">
            <h3 class="category-title">{{ category }}</h3>
            <ul>
              <li v-for="post in getPostsByCategory(category)" :key="post.id">
                <router-link :to="`/blog/${post.id}`">{{ post.title }}</router-link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section class="tags-cloud">
        <h2 class="section-title">按标签浏览</h2>
        <div class="tags">
          <span v-for="tag in allTags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { posts } from '../data/posts'

const categories = ref(['AI技术', '前端开发'])

const allTags = computed(() => {
  const tags = new Set()
  posts.forEach(post => {
    post.tags.forEach(tag => tags.add(tag))
  })
  return Array.from(tags)
})

const getPostsByCategory = (category) => {
  return posts.filter(post => post.category === category)
}
</script>

<style scoped>
.archive {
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
  margin-bottom: 64px;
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
  margin-bottom: 64px;
}

.section-title {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 32px;
  color: var(--text-color);
}

.timeline {
  background: var(--bg-soft);
  border-radius: 16px;
  padding: 48px;
  border: 1px solid var(--border-color);
}

.year-title {
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 32px;
  color: #00d4ff;
  position: relative;
  padding-left: 24px;
}

.year-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 8px;
  background: linear-gradient(135deg, #00d4ff 0%, #00ff88 100%);
  border-radius: 50%;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
}

.month-group {
  margin-bottom: 32px;
}

.month-title {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 16px;
  color: var(--text-secondary);
  padding-left: 24px;
}

.post-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.archive-item {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 20px 24px;
  background: var(--bg-color);
  border-radius: 12px;
  border: 1px solid var(--border-color);
  text-decoration: none;
  transition: all 0.3s ease;
  flex-wrap: wrap;
}

.archive-item:hover {
  transform: translateX(8px);
  border-color: #00d4ff;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
}

.archive-item .post-date {
  color: var(--text-secondary);
  font-size: 14px;
  min-width: 100px;
}

.archive-item .post-title {
  flex: 1;
  color: var(--text-color);
  font-weight: 600;
  font-size: 16px;
}

.archive-item .post-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.categories {
  background: var(--bg-soft);
  border-radius: 16px;
  padding: 48px;
  border: 1px solid var(--border-color);
}

.category-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
}

.category-group {
  padding: 24px;
  background: var(--bg-color);
  border-radius: 12px;
  border: 1px solid var(--border-color);
}

.category-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 16px;
  color: #00d4ff;
}

.category-group ul {
  list-style: none;
  padding: 0;
}

.category-group li {
  padding: 8px 0;
  border-bottom: 1px solid var(--border-color);
}

.category-group li:last-child {
  border-bottom: none;
}

.category-group a {
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.2s ease;
  display: block;
}

.category-group a:hover {
  color: #00d4ff;
  padding-left: 8px;
}

.tags-cloud {
  background: var(--bg-soft);
  border-radius: 16px;
  padding: 48px;
  border: 1px solid var(--border-color);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.tag {
  display: inline-block;
  padding: 8px 16px;
  border-radius: 20px;
  background: rgba(0, 212, 255, 0.1);
  color: #00d4ff;
  font-size: 14px;
  font-weight: 600;
  border: 1px solid #00d4ff;
  transition: all 0.3s ease;
  cursor: pointer;
}

.tag:hover {
  background: linear-gradient(135deg, #00d4ff 0%, #00ff88 100%);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
}

@media (max-width: 768px) {
  .timeline,
  .categories,
  .tags-cloud {
    padding: 32px 24px;
  }

  .page-title {
    font-size: 36px;
  }

  .archive-item {
    flex-direction: column;
    align-items: flex-start;
  }

  .archive-item .post-date {
    min-width: auto;
  }

  .category-list {
    grid-template-columns: 1fr;
  }
}
</style>
