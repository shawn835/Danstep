<script setup>
import { Users } from 'lucide-vue-next'
import { impactMetrics } from '../data/danstep'
</script>

<template>
  <section id="impact" class="section bg-navy text-white">
    <div class="container">
      <div class="section-header center">
        <span class="section-eyebrow text-teal-light">Sustainability &amp; Community</span>
        <h2>Measurable Impact for Nairobi’s Circular Economy</h2>
        <p class="text-slate-300">
          Beyond keeping hazardous waste out of landfills, Danstep equips young Kenyans with
          practical electronics repair skills and makes affordable refurbished tech accessible.
        </p>
      </div>

      <div class="metrics-grid">
        <div v-for="metric in impactMetrics" :key="metric.label" class="metric-card">
          <div class="metric-value">{{ metric.value }}</div>
          <div class="metric-unit">{{ metric.unit }}</div>
          <div class="metric-label">{{ metric.label }}</div>
        </div>
      </div>

      <div class="impact-feature">
        <div class="impact-image-frame">
          <img
            src="../assets/images/tech-1.jpg"
            alt="Technician testing and repairing electronics in a workshop"
            loading="lazy"
          />
        </div>

        <div class="impact-banner-content">
          <div class="impact-banner-icon">
            <Users :size="24" />
          </div>
          <h4>Youth Technical Skills &amp; Green Jobs</h4>
          <p>
            Our workshop and recovery operations provide hands-on training in diagnostics,
            component repair, and safe e-waste handling—building dignified careers in Kenya’s
            growing repair and circular technology economy.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1.1rem;
  margin-bottom: 2.5rem;
}

.metric-card {
  background-color: var(--navy-800);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  padding: 1.5rem 1.1rem;
  text-align: center;
}

.metric-value {
  font-size: 1.85rem;
  font-weight: 800;
  color: var(--teal-400);
  line-height: 1.1;
}

.metric-unit {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--white);
  margin: 0.25rem 0 0.5rem;
}

.metric-label {
  font-size: 0.85rem;
  color: #94a3b8;
}

.impact-feature {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  background-color: rgba(20, 184, 166, 0.08);
  border: 1px solid rgba(45, 212, 191, 0.22);
  border-radius: 16px;
  overflow: hidden;
}

.impact-image-frame {
  min-height: 210px;
}

.impact-image-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.impact-banner-content {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.impact-banner-icon {
  width: 46px;
  height: 46px;
  border-radius: 11px;
  background-color: var(--teal-600);
  color: var(--white);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.impact-banner-content h4 {
  font-size: 1.18rem;
  margin-bottom: 0.5rem;
}

.impact-banner-content p {
  font-size: 0.94rem;
  color: #cbd5e1;
}

@media (max-width: 960px) {
  .metrics-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .impact-feature {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .metrics-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
