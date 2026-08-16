<template>
  <section class="section">
    <div class="container">
      <h1 class="section-title">About Me</h1>
      <p class="section-sub">A bit about who I am and what I do</p>

      <div class="about-grid">
        <div class="about-text">
          <p>
            I'm Kiên Vũ, a software engineer passionate about building web applications
            that are both functional and delightful to use. I enjoy working across the
            stack — from crafting smooth UIs to designing robust back-end systems.
          </p>
          <p>
            When I'm not coding, you'll find me exploring new technologies, contributing
            to open-source projects, or leveling up in gaming. I believe great software
            is a combination of clean code, thoughtful design, and a good developer experience.
          </p>
          <a href="https://github.com/juartaurus98" target="_blank" rel="noopener" class="btn btn-primary" style="margin-top: 1rem; width: fit-content;">
            GitHub Profile
          </a>
        </div>

        <div class="skills-panel">
          <h3>Skills</h3>
          <div class="skill-group" v-for="group in skillGroups" :key="group.label">
            <span class="skill-label">{{ group.label }}</span>
            <div class="skill-tags">
              <span class="tag" v-for="s in group.items" :key="s">{{ s }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const skillGroups = [
  { label: 'Frontend', items: ['Vue 3', 'TypeScript', 'HTML/CSS', 'Vite'] },
  { label: 'Backend',  items: ['Node.js', 'Python', 'REST APIs'] },
  { label: 'Tools',    items: ['Git', 'Docker', 'Linux', 'VS Code'] },
]
</script>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

.about-text {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  color: var(--color-muted);
  line-height: 1.8;
}

.skills-panel {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.skills-panel h3 {
  font-size: 1.1rem;
  font-weight: 700;
}

.skill-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.skill-label {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--color-muted);
  font-weight: 600;
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

@media (max-width: 700px) {
  .about-grid { grid-template-columns: 1fr; }
}
</style>
