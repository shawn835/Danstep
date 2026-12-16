<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Recycle, Menu, X } from 'lucide-vue-next'
import { navLinks } from '../data/danstep'

const emit = defineEmits(['navigate'])

const mobileMenuOpen = ref(false)
const activeSection = ref('home')
const isScrolled = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 24
  const sections = navLinks.map((link) => document.getElementById(link.id))
  const scrollPos = window.scrollY + 140

  for (let i = sections.length - 1; i >= 0; i--) {
    const section = sections[i]
    if (section && section.offsetTop <= scrollPos) {
      activeSection.value = navLinks[i].id
      break
    }
  }
}

const handleNavClick = (id) => {
  mobileMenuOpen.value = false
  emit('navigate', id)
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header :class="['navbar', { 'navbar-scrolled': isScrolled }]">
    <div class="container nav-inner">
      <a href="#home" class="brand" @click.prevent="handleNavClick('home')">
        <div class="brand-icon">
          <Recycle :size="22" />
        </div>
        <div class="brand-text">
          <span class="brand-name">DANSTEP</span>
          <span class="brand-sub">CO. LTD</span>
        </div>
      </a>

      <!-- Desktop Nav -->
      <nav class="nav-links">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          :class="['nav-link', { active: activeSection === link.id }]"
          @click.prevent="handleNavClick(link.id)"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="nav-actions">
        <button class="btn btn-primary btn-sm" @click="handleNavClick('contact')">
          Book Pickup
        </button>
        <button
          class="mobile-toggle"
          aria-label="Toggle Menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <X v-if="mobileMenuOpen" :size="24" />
          <Menu v-else :size="24" />
        </button>
      </div>
    </div>

    <!-- Mobile Dropdown -->
    <div v-if="mobileMenuOpen" class="mobile-menu">
      <a
        v-for="link in navLinks"
        :key="link.id"
        :href="`#${link.id}`"
        class="mobile-link"
        @click.prevent="handleNavClick(link.id)"
      >
        {{ link.label }}
      </a>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--navy-950);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  transition: box-shadow 0.2s ease;
}

.navbar-scrolled {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  color: var(--white);
}

.brand-icon {
  width: 38px;
  height: 38px;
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
  font-size: 1.15rem;
  letter-spacing: 0.04em;
}

.brand-sub {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--teal-400);
  letter-spacing: 0.14em;
}

.nav-links {
  display: flex;
  gap: 1.75rem;
}

.nav-link {
  color: #cbd5e1;
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-link:hover,
.nav-link.active {
  color: var(--teal-400);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.mobile-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--white);
  cursor: pointer;
}

.mobile-menu {
  display: flex;
  flex-direction: column;
  background-color: var(--navy-900);
  padding: 1rem 1.25rem 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.mobile-link {
  color: #e2e8f0;
  text-decoration: none;
  padding: 0.65rem 0;
  font-weight: 500;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

@media (max-width: 768px) {
  .nav-links,
  .nav-actions .btn {
    display: none;
  }

  .mobile-toggle {
    display: block;
  }
}
</style>
