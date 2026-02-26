export const posts = [
  {
    id: 'ai-prompt-guide',
    title: 'AI Prompt 实战指南',
    excerpt: '如何编写高质量的 AI Prompt，提升 AI 工具的使用效率',
    date: '2024-12-15',
    category: 'AI技术',
    tags: ['AI', 'Prompt', 'ChatGPT'],
    content: `
      <h2>什么是 Prompt？</h2>
      <p>Prompt 是与 AI 模型交互的关键，一个好的 Prompt 能够显著提升 AI 的输出质量。</p>

      <h2>编写高质量 Prompt 的技巧</h2>

      <h3>1. 明确角色定位</h3>
      <pre><code>你是一位资深的前端开发工程师，擅长 Vue 3 和 TypeScript。</code></pre>

      <h3>2. 提供清晰的上下文</h3>
      <pre><code>我正在开发一个电商网站，需要实现购物车功能。
用户可以添加商品、修改数量、删除商品。</code></pre>

      <h3>3. 指定输出格式</h3>
      <pre><code>请以 Markdown 格式输出，包含代码示例和注释。</code></pre>

      <h2>实战案例</h2>

      <h3>案例 1：代码生成</h3>
      <p><strong>Prompt:</strong></p>
      <pre><code>作为 Vue 3 专家，帮我创建一个响应式的购物车组件。
要求：
1. 使用 Composition API
2. 支持添加、删除、修改数量
3. 计算总价
4. TypeScript 类型定义</code></pre>

      <h3>案例 2：代码优化</h3>
      <p><strong>Prompt:</strong></p>
      <pre><code>以下是我的代码，请帮我优化性能和可读性：
[代码]

优化方向：
1. 减少不必要的重渲染
2. 提取可复用逻辑
3. 改进命名</code></pre>

      <h2>总结</h2>
      <p>掌握 Prompt 工程能够让你更高效地使用 AI 工具，提升开发效率。</p>

      <h2>相关资源</h2>
      <ul>
        <li><a href="https://platform.openai.com/docs/guides/prompt-engineering" target="_blank">OpenAI Prompt Engineering Guide</a></li>
        <li><a href="https://docs.anthropic.com/claude/prompt-library" target="_blank">Anthropic Prompt Library</a></li>
      </ul>
    `
  },
  {
    id: 'vue3-best-practices',
    title: 'Vue 3 最佳实践',
    excerpt: 'Vue 3 组合式 API 的使用技巧和性能优化方案',
    date: '2024-12-10',
    category: '前端开发',
    tags: ['Vue', '前端', 'TypeScript'],
    content: `
      <h2>组合式 API (Composition API)</h2>
      <p>Vue 3 引入的 Composition API 提供了更灵活的代码组织方式。</p>

      <h3>基础用法</h3>
      <pre><code>&lt;script setup lang="ts"&gt;
import { ref, computed } from 'vue'

const count = ref(0)
const doubled = computed(() => count.value * 2)

function increment() {
  count.value++
}
&lt;/script&gt;

&lt;template&gt;
  &lt;div&gt;
    &lt;p&gt;Count: {{ count }}&lt;/p&gt;
    &lt;p&gt;Doubled: {{ doubled }}&lt;/p&gt;
    &lt;button @click="increment"&gt;增加&lt;/button&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>

      <h2>可组合函数 (Composables)</h2>
      <p>提取可复用逻辑到独立的函数中。</p>

      <pre><code>// useCounter.ts
import { ref } from 'vue'

export function useCounter(initialValue = 0) {
  const count = ref(initialValue)

  function increment() {
    count.value++
  }

  function decrement() {
    count.value--
  }

  return {
    count,
    increment,
    decrement
  }
}</code></pre>

      <p>使用：</p>
      <pre><code>&lt;script setup lang="ts"&gt;
import { useCounter } from './composables/useCounter'

const { count, increment, decrement } = useCounter(10)
&lt;/script&gt;</code></pre>

      <h2>性能优化</h2>

      <h3>1. 使用 v-memo</h3>
      <pre><code>&lt;template&gt;
  &lt;div v-memo="[item.id, item.selected]"&gt;
    {{ item.name }}
  &lt;/div&gt;
&lt;/template&gt;</code></pre>

      <h3>2. 异步组件</h3>
      <pre><code>import { defineAsyncComponent } from 'vue'

const AsyncComp = defineAsyncComponent(() =>
  import('./components/HeavyComponent.vue')
)</code></pre>

      <h3>3. 虚拟滚动</h3>
      <p>对于长列表，使用虚拟滚动库如 <code>vue-virtual-scroller</code>。</p>

      <h2>TypeScript 集成</h2>
      <pre><code>interface User {
  id: number
  name: string
  email: string
}

const user = ref&lt;User&gt;({
  id: 1,
  name: '超人羊',
  email: 'example@example.com'
})</code></pre>

      <h2>总结</h2>
      <p>Vue 3 的 Composition API 提供了更好的代码组织和复用能力，结合 TypeScript 可以构建类型安全的应用。</p>

      <h2>推荐阅读</h2>
      <ul>
        <li><a href="https://vuejs.org/" target="_blank">Vue 3 官方文档</a></li>
        <li><a href="https://vuejs.org/guide/best-practices/performance.html" target="_blank">Vue 3 性能优化指南</a></li>
      </ul>
    `
  }
]
