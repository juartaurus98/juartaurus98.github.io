<template>
  <footer class="footer">
    <div class="container footer-inner">
      <span class="footer-name">Kiên Vũ</span>
      <div class="footer-links">
        <a href="https://github.com/juartaurus98" target="_blank" rel="noopener">GitHub</a>
        <a href="mailto:kienvs@edupia.vn">Email</a>
      </div>
      <span class="footer-copy">&copy; {{ year }}</span>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  border-top: 1px solid var(--color-border);
  padding: 2rem 0;
  margin-top: auto;
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  font-size: 0.9rem;
  color: var(--color-muted);
}

.footer-name { font-weight: 600; color: var(--color-text); }

.footer-links {
  display: flex;
  gap: 1.5rem;
}

.footer-links a {
  color: var(--color-muted);
  font-weight: 500;
}

.footer-links a:hover { color: var(--color-primary-light); }
</style>
