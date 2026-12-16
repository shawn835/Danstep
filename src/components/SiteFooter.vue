<script setup>
import { Recycle } from 'lucide-vue-next'
import { navLinks } from '../data/danstep'

const emit = defineEmits(['navigate'])
</script>

<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <a href="#home" class="brand" @click.prevent="emit('navigate', 'home')">
          <div class="brand-icon">
            <Recycle :size="20" />
          </div>
          <div class="brand-text">
            <span class="brand-name">DANSTEP</span>
            <span class="brand-sub">CO. LTD</span>
          </div>
        </a>
        <p>
          Integrated E-Waste Recovery, IT Refurbishment &amp; Circular Technology Solutions in
          Nairobi, Kenya.
        </p>
      </div>

      <div class="footer-links">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          @click.prevent="emit('navigate', link.id)"
        >
          {{ link.label }}
        </a>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container bottom-row">
        <span>&copy; {{ new Date().getFullYear() }} Danstep Co. Ltd. All rights reserved.</span>
        <span>100% Kenyan-Owned • Nairobi County</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: var(--navy-950);
  color: #94a3b8;
  padding-top: 3.5rem;
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 2rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  color: var(--white);
}

.brand-icon {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  background: linear-gradient(135deg, var(--teal-500), var(--teal-600));
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--white);
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.05;
}

.brand-name {
  font-weight: 800;
  font-size: 1.1rem;
  letter-spacing: 0.04em;
}

.brand-sub {
  font-size: 0.65rem;
  font-weight: 600;
  color: var(--teal-400);
  letter-spacing: 0.14em;
}

.footer-brand p {
  margin-top: 0.85rem;
  max-width: 360px;
  font-size: 0.9rem;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.footer-links a {
  color: #cbd5e1;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s;
}

.footer-links a:hover {
  color: var(--teal-400);
}

.footer-bottom {
  padding: 1.25rem 0;
  font-size: 0.83rem;
}

.bottom-row {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
}
</style>
