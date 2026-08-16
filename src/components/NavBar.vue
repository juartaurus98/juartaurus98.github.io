<template>
  <header class="navbar">
    <div class="container nav-inner">
      <RouterLink to="/" class="logo">KV</RouterLink>
      <nav class="nav-links">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/projects">Projects</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
      </nav>
      <button class="menu-btn" @click="open = !open" aria-label="Toggle menu">
        <span :class="{ active: open }">&#9776;</span>
      </button>
    </div>
    <nav class="mobile-menu" v-show="open" @click="open = false">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/about">About</RouterLink>
      <RouterLink to="/projects">Projects</RouterLink>
      <RouterLink to="/contact">Contact</RouterLink>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue'
const open = ref(false)
</script>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(15, 15, 19, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
}

.nav-inner {
  display: flex;
  align-items: center;
  height: 64px;
  gap: 2rem;
}

.logo {
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--color-primary-light);
  letter-spacing: -0.5px;
  margin-right: auto;
}

.nav-links {
  display: flex;
  gap: 1.8rem;
}

.nav-links a, .mobile-menu a {
  color: var(--color-muted);
  font-weight: 500;
  font-size: 0.95rem;
  transition: color var(--transition);
}

.nav-links a:hover, .nav-links a.router-link-active {
  color: var(--color-text);
}

.menu-btn {
  display: none;
  background: none;
  border: none;
  color: var(--color-text);
  font-size: 1.5rem;
  cursor: pointer;
}

.mobile-menu {
  display: flex;
  flex-direction: column;
  padding: 1rem 1.5rem;
  gap: 1rem;
  border-top: 1px solid var(--color-border);
}

.mobile-menu a {
  font-size: 1rem;
}

@media (max-width: 600px) {
  .nav-links { display: none; }
  .menu-btn { display: block; }
}
</style>
