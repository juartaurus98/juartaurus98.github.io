<template>
  <section class="section">
    <div class="container contact-wrap">
      <h1 class="section-title">Get in Touch</h1>
      <p class="section-sub">I'm open to opportunities, collaborations, or just a chat.</p>

      <div class="contact-grid">
        <div class="contact-channels">
          <a href="mailto:kienvs@edupia.vn" class="channel-card">
            <span class="channel-icon">✉️</span>
            <div>
              <div class="channel-label">Email</div>
              <div class="channel-value">kienvs@edupia.vn</div>
            </div>
          </a>
          <a href="https://github.com/juartaurus98" target="_blank" rel="noopener" class="channel-card">
            <span class="channel-icon">
              <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.56 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z"/>
              </svg>
            </span>
            <div>
              <div class="channel-label">GitHub</div>
              <div class="channel-value">juartaurus98</div>
            </div>
          </a>
        </div>

        <form class="contact-form" @submit.prevent="handleSubmit">
          <div class="form-group">
            <label for="name">Name</label>
            <input id="name" v-model="form.name" type="text" placeholder="Your name" required />
          </div>
          <div class="form-group">
            <label for="email">Email</label>
            <input id="email" v-model="form.email" type="email" placeholder="your@email.com" required />
          </div>
          <div class="form-group">
            <label for="message">Message</label>
            <textarea id="message" v-model="form.message" rows="5" placeholder="What's on your mind?" required></textarea>
          </div>
          <button type="submit" class="btn btn-primary">Send Message</button>
          <p v-if="sent" class="sent-msg">Thanks! I'll get back to you soon.</p>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({ name: '', email: '', message: '' })
const sent = ref(false)

function handleSubmit() {
  const { name, email, message } = form.value
  window.location.href = `mailto:kienvs@edupia.vn?subject=Portfolio contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0A%0AFrom: ${encodeURIComponent(email)}`
  sent.value = true
}
</script>

<style scoped>
.contact-wrap { max-width: 900px; }

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 3rem;
  align-items: start;
}

.contact-channels {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.channel-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 1.25rem;
  color: var(--color-text);
  transition: border-color var(--transition);
}

.channel-card:hover { border-color: var(--color-primary); color: var(--color-text); }

.channel-icon { font-size: 1.75rem; line-height: 1; }

.channel-label {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--color-muted);
  font-weight: 600;
}

.channel-value { font-weight: 600; font-size: 0.95rem; }

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-group label {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-muted);
}

.form-group input,
.form-group textarea {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 0.7rem 1rem;
  color: var(--color-text);
  font-size: 0.95rem;
  font-family: inherit;
  transition: border-color var(--transition);
  resize: vertical;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--color-primary);
}

.sent-msg {
  color: #4ade80;
  font-size: 0.9rem;
}

@media (max-width: 700px) {
  .contact-grid { grid-template-columns: 1fr; }
}
</style>
