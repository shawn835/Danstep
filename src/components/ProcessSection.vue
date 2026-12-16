<script setup>
import { workflowSteps } from '../data/danstep'
</script>

<template>
  <section id="process" class="section bg-white">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">Traceable Workflow</span>
        <h2>How Our Recovery Process Works</h2>
        <p>
          Every pickup follows a documented four-stage process built for accountability, worker
          safety, and maximum resource recovery.
        </p>
      </div>

      <div class="steps-grid">
        <div v-for="item in workflowSteps" :key="item.step" class="step-card">
          <span class="step-number">{{ item.step }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.detail }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.steps-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.step-card {
  border: 1px solid var(--slate-200);
  border-radius: 14px;
  padding: 1.65rem;
  background-color: var(--slate-50);
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.step-card:hover {
  border-color: var(--teal-500);
  transform: translateY(-2px);
}

.step-number {
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 800;
  color: var(--teal-600);
  background-color: var(--teal-50);
  border: 1px solid #99f6e4;
  padding: 0.25rem 0.65rem;
  border-radius: 6px;
  margin-bottom: 1rem;
}

.step-card h3 {
  font-size: 1.05rem;
  margin-bottom: 0.55rem;
  color: var(--navy-900);
}

.step-card p {
  font-size: 0.9rem;
  color: var(--slate-600);
}

@media (max-width: 960px) {
  .steps-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .steps-grid {
    grid-template-columns: 1fr;
  }
}
</style>
