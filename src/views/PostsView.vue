<template>
  <section class="section">
    <div class="container">
      <h1 class="section-title">Posts</h1>
      <p class="section-sub">Ghi chú, kinh nghiệm và những điều tôi chia sẻ</p>

      <div v-if="posts.length" class="post-list">
        <RouterLink
          v-for="post in posts"
          :key="post.slug"
          :to="`/posts/${post.slug}`"
          class="post-item"
        >
          <div class="post-meta">
            <time>{{ formatDate(post.date) }}</time>
          </div>
          <h2 class="post-item-title">{{ post.title }}</h2>
          <p class="post-item-desc">{{ post.description }}</p>
          <div class="post-item-tags">
            <span class="tag" v-for="t in post.tags" :key="t">{{ t }}</span>
          </div>
        </RouterLink>
      </div>

      <p v-else class="empty">Chưa có bài viết nào. Hãy quay lại sau nhé!</p>
    </div>
  </section>
</template>

<script setup>
import { posts, formatDate } from '../lib/posts'
</script>

<style scoped>
.post-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.post-item {
  display: block;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 1.5rem 1.75rem;
  color: var(--color-text);
  transition: border-color var(--transition), transform var(--transition);
}

.post-item:hover {
  border-color: var(--color-primary);
  transform: translateY(-2px);
  color: var(--color-text);
}

.post-meta {
  font-size: 0.85rem;
  color: var(--color-muted);
  margin-bottom: 0.4rem;
}

.post-item-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.4rem;
}

.post-item-desc {
  color: var(--color-muted);
  font-size: 0.95rem;
  line-height: 1.65;
  margin-bottom: 0.75rem;
}

.post-item-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.empty {
  color: var(--color-muted);
  padding: 2rem 0;
}
</style>
