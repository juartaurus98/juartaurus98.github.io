<template>
  <section class="hero section">
    <div class="container hero-inner">
      <div class="hero-content">
        <span class="tag">Available for work</span>
        <h1 class="hero-title">Hi, I'm <span class="highlight">Kiên Vũ</span></h1>
        <p class="hero-sub">
          Software engineer building clean, performant web experiences.
          I love turning ideas into products people enjoy using.
        </p>
        <div class="hero-actions">
          <RouterLink to="/projects" class="btn btn-primary">View Projects</RouterLink>
          <RouterLink to="/contact" class="btn btn-outline">Get in Touch</RouterLink>
        </div>
        <div class="hero-skills">
          <span class="tag" v-for="skill in skills" :key="skill">{{ skill }}</span>
        </div>
      </div>
      <div class="hero-avatar" aria-hidden="true">KV</div>
    </div>
  </section>
</template>

<script setup>
const skills = ['Vue', 'TypeScript', 'Node.js', 'Python', 'Git']
</script>

<style scoped>
.hero-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
  min-height: 70vh;
}

.hero-content {
  max-width: 560px;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.hero-title {
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -1px;
}

.highlight {
  color: var(--color-primary-light);
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-sub {
  color: var(--color-muted);
  font-size: 1.1rem;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.hero-skills {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-top: 0.5rem;
}

.hero-avatar {
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  font-weight: 800;
  color: #fff;
  flex-shrink: 0;
  box-shadow: 0 0 60px rgba(99, 102, 241, 0.3);
}

@media (max-width: 700px) {
  .hero-inner { flex-direction: column-reverse; min-height: auto; padding: 2rem 0; }
  .hero-avatar { width: 140px; height: 140px; font-size: 2.5rem; }
}
</style>
