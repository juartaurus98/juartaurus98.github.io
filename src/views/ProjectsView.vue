<template>
  <section class="section">
    <div class="container">
      <h1 class="section-title">Projects</h1>
      <p class="section-sub">Things I've built and shipped</p>

      <div class="projects-grid">
        <article class="project-card" v-for="project in projects" :key="project.title">
          <div class="project-header">
            <span class="project-icon">{{ project.icon }}</span>
            <div class="project-links">
              <a v-if="project.github" :href="project.github" target="_blank" rel="noopener" title="GitHub">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.56 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z"/>
                </svg>
              </a>
              <a v-if="project.demo" :href="project.demo" target="_blank" rel="noopener" title="Live demo">
                <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
              </a>
            </div>
          </div>
          <h3 class="project-title">{{ project.title }}</h3>
          <p class="project-desc">{{ project.description }}</p>
          <div class="project-tags">
            <span class="tag" v-for="t in project.tags" :key="t">{{ t }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const projects = [
  {
    icon: '🚀',
    title: 'Project Alpha',
    description: 'A full-stack web application with real-time features. Built for scale with a modern tech stack.',
    tags: ['Vue', 'Node.js', 'PostgreSQL'],
    github: 'https://github.com/juartaurus98',
    demo: null,
  },
  {
    icon: '🎮',
    title: 'Project Beta',
    description: 'An interactive tool that makes complex workflows simple. Focused on developer experience.',
    tags: ['TypeScript', 'Vite', 'REST API'],
    github: 'https://github.com/juartaurus98',
    demo: null,
  },
  {
    icon: '🧠',
    title: 'Project Gamma',
    description: 'An automation pipeline that saves hours of manual work. Integrates with multiple services.',
    tags: ['Python', 'Docker', 'CI/CD'],
    github: 'https://github.com/juartaurus98',
    demo: null,
  },
]
</script>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.project-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  transition: border-color var(--transition), transform var(--transition);
}

.project-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-3px);
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.project-icon { font-size: 2rem; }

.project-links {
  display: flex;
  gap: 0.75rem;
}

.project-links a {
  color: var(--color-muted);
  display: flex;
  align-items: center;
}

.project-links a:hover { color: var(--color-primary-light); }

.project-title {
  font-size: 1.15rem;
  font-weight: 700;
}

.project-desc {
  color: var(--color-muted);
  font-size: 0.95rem;
  line-height: 1.65;
  flex: 1;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.25rem;
}
</style>
