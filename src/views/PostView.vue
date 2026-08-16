<template>
  <article class="section" v-if="post">
    <div class="container post-container">
      <RouterLink to="/posts" class="back-link">&larr; Tất cả bài viết</RouterLink>
      <h1 class="post-title">{{ post.title }}</h1>
      <div class="post-meta">
        <time>{{ formatDate(post.date) }}</time>
        <span class="tag" v-for="t in post.tags" :key="t">{{ t }}</span>
      </div>
      <div class="markdown-body" v-html="post.html"></div>
    </div>
  </article>

  <section class="section" v-else>
    <div class="container">
      <h1 class="section-title">Không tìm thấy bài viết</h1>
      <p class="section-sub">Bài viết này không tồn tại hoặc đã bị xoá.</p>
      <RouterLink to="/posts" class="btn btn-primary">Quay lại danh sách</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getPost, formatDate } from '../lib/posts'

const route = useRoute()
const post = computed(() => getPost(route.params.slug))
</script>

<style scoped>
.post-container {
  max-width: 760px;
}

.back-link {
  display: inline-block;
  font-size: 0.9rem;
  color: var(--color-muted);
  margin-bottom: 2rem;
}

.back-link:hover {
  color: var(--color-primary-light);
}

.post-title {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.5px;
  margin-bottom: 1rem;
}

.post-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  font-size: 0.9rem;
  color: var(--color-muted);
  margin-bottom: 2.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--color-border);
}
</style>
