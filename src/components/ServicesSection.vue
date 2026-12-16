<script setup>
import { ref, computed } from 'vue'
import { services } from '../data/danstep'

const activeAudience = ref('all')

const filteredServices = computed(() => {
  if (activeAudience.value === 'all') return services
  return services.filter((s) => s.audience === activeAudience.value || s.audience === 'all')
})
</script>

<template>
  <section id="services" class="section bg-slate">
    <div class="container">
      <div class="section-header center">
        <span class="section-eyebrow">Our Operations &amp; Services</span>
        <h2>End-to-End E-Waste &amp; Circular IT Solutions</h2>
        <p>
          Whether you are decommissioning an office server room, upgrading school computer labs, or
          clearing household electronics, we handle the entire lifecycle.
        </p>

        <!-- Audience Filter Tabs -->
        <div class="filter-tabs">
          <button
            :class="['tab-btn', { active: activeAudience === 'all' }]"
            @click="activeAudience = 'all'"
          >
            All Services
          </button>
          <button
            :class="['tab-btn', { active: activeAudience === 'institutions' }]"
            @click="activeAudience = 'institutions'"
          >
            Corporate &amp; Institutional
          </button>
        </div>
      </div>

      <div class="services-grid">
        <div v-for="service in filteredServices" :key="service.id" class="service-card">
          <div class="service-top">
            <div class="service-icon">
              <component :is="service.icon" :size="24" />
            </div>
            <span class="service-tag">{{ service.tag }}</span>
          </div>
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.filter-tabs {
  display: inline-flex;
  background-color: var(--slate-200);
  padding: 0.3rem;
  border-radius: 10px;
  margin-top: 1.5rem;
}

.tab-btn {
  padding: 0.5rem 1.1rem;
  border: none;
  background: transparent;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--slate-600);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.tab-btn.active {
  background-color: var(--white);
  color: var(--navy-900);
  box-shadow: var(--shadow-sm);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.service-card {
  background-color: var(--white);
  border: 1px solid var(--slate-200);
  border-radius: 14px;
  padding: 1.75rem;
  transition: transform 0.2s, box-shadow 0.2s;
}

.service-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.service-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.15rem;
}

.service-icon {
  width: 46px;
  height: 46px;
  border-radius: 11px;
  background-color: var(--teal-50);
  color: var(--teal-600);
  display: flex;
  align-items: center;
  justify-content: center;
}

.service-tag {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--slate-500);
  background-color: var(--slate-100);
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
}

.service-card h3 {
  font-size: 1.12rem;
  margin-bottom: 0.6rem;
  color: var(--navy-900);
}

.service-card p {
  font-size: 0.92rem;
  color: var(--slate-600);
}

@media (max-width: 960px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .services-grid {
    grid-template-columns: 1fr;
  }
}
</style>
