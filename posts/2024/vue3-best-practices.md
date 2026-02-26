---
title: Vue 3 最佳实践
date: 2024-12-10
tags: [Vue, 前端, TypeScript]
category: 前端开发
---

# Vue 3 最佳实践

## 组合式 API (Composition API)

Vue 3 引入的 Composition API 提供了更灵活的代码组织方式。

### 基础用法

```vue
<script setup lang="ts">
import { ref, computed } from 'vue'

const count = ref(0)
const doubled = computed(() => count.value * 2)

function increment() {
  count.value++
}
</script>

<template>
  <div>
    <p>Count: {{ count }}</p>
    <p>Doubled: {{ doubled }}</p>
    <button @click="increment">增加</button>
  </div>
</template>
```

## 可组合函数 (Composables)

提取可复用逻辑到独立的函数中。

```ts
// useCounter.ts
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
}
```

使用：

```vue
<script setup lang="ts">
import { useCounter } from './composables/useCounter'

const { count, increment, decrement } = useCounter(10)
</script>
```

## 性能优化

### 1. 使用 v-memo

```vue
<template>
  <div v-memo="[item.id, item.selected]">
    {{ item.name }}
  </div>
</template>
```

### 2. 异步组件

```ts
import { defineAsyncComponent } from 'vue'

const AsyncComp = defineAsyncComponent(() =>
  import('./components/HeavyComponent.vue')
)
```

### 3. 虚拟滚动

对于长列表，使用虚拟滚动库如 `vue-virtual-scroller`。

## TypeScript 集成

```ts
interface User {
  id: number
  name: string
  email: string
}

const user = ref<User>({
  id: 1,
  name: '超人羊',
  email: 'example@example.com'
})
```

## 总结

Vue 3 的 Composition API 提供了更好的代码组织和复用能力，结合 TypeScript 可以构建类型安全的应用。

## 推荐阅读

- [Vue 3 官方文档](https://vuejs.org/)
- [Vue 3 性能优化指南](https://vuejs.org/guide/best-practices/performance.html)
