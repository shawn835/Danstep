<script setup>
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Truck,
  Wrench,
  Cpu,
  QrCode
} from 'lucide-vue-next'

const emit = defineEmits(['navigate'])
</script>

<template>
  <section id="home" class="hero">
    <div class="container hero-grid">
      <div class="hero-content">
        <div class="badge">
          <ShieldCheck :size="15" />
          <span>Nairobi County • Licensed &amp; Traceable E-Waste Management</span>
        </div>

        <h1>
          Responsible E-Waste Recovery &amp;
          <span class="text-teal">Circular Technology</span> in Kenya.
        </h1>

        <p class="hero-lead">
          Danstep Co. Ltd provides offices, schools, institutions, and households across Nairobi
          with safe electronic waste collection, certified digital tracking, IT refurbishment, and
          responsible material recovery.
        </p>

        <div class="hero-cta">
          <button class="btn btn-primary" @click="emit('navigate', 'contact')">
            <span>Schedule a Collection</span>
            <ArrowRight :size="18" />
          </button>
          <button class="btn btn-outline-light" @click="emit('navigate', 'services')">
            Explore Our Services
          </button>
        </div>

        <div class="hero-highlights">
          <div class="highlight-item">
            <CheckCircle2 :size="17" class="text-teal" />
            <span>100% Kenyan-Owned Enterprise</span>
          </div>
          <div class="highlight-item">
            <CheckCircle2 :size="17" class="text-teal" />
            <span>Digital Chain-of-Custody</span>
          </div>
          <div class="highlight-item">
            <CheckCircle2 :size="17" class="text-teal" />
            <span>NEMA &amp; Safety Compliant</span>
          </div>
        </div>
      </div>

      <!-- Right Column: Visual Banner + Circular Loop Card -->
      <div class="hero-visual-stack">
        <div class="hero-image-frame">
          <img
            src="https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=900&q=80"
            alt="Electronics repair and hardware recovery workstation"
            loading="eager"
          />
          <div class="image-caption">
            <span class="status-dot"></span>
            <span>Nairobi Sorting, Refurbishment &amp; Recovery Operations</span>
          </div>
        </div>

        <div class="hero-card">
          <h3>Integrated Circular Lifecycle</h3>
          <ul class="hero-card-list">
            <li>
              <div class="mini-icon"><Truck :size="17" /></div>
              <div>
                <strong>Verified Nairobi Pickup</strong>
                <p>Scheduled collection with documented weights and item logs.</p>
              </div>
            </li>
            <li>
              <div class="mini-icon"><Wrench :size="17" /></div>
              <div>
                <strong>Repair &amp; Refurbishment First</strong>
                <p>Functional laptops &amp; PCs restored for affordable local reuse.</p>
              </div>
            </li>
            <li>
              <div class="mini-icon"><Cpu :size="17" /></div>
              <div>
                <strong>Clean Material Separation</strong>
                <p>Metals, boards, and plastics recovered safely without open burning.</p>
              </div>
            </li>
            <li>
              <div class="mini-icon"><QrCode :size="17" /></div>
              <div>
                <strong>Audit-Ready Compliance Records</strong>
                <p>Full traceability from collection gate to licensed downstream partners.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: radial-gradient(circle at top right, #132a3a 0%, var(--navy-950) 65%);
  color: var(--white);
  padding: 4.5rem 0 5rem;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  gap: 3rem;
  align-items: center;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background-color: rgba(20, 184, 166, 0.14);
  border: 1px solid rgba(45, 212, 191, 0.3);
  color: var(--teal-400);
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 600;
  margin-bottom: 1.35rem;
}

.hero-lead {
  color: #cbd5e1;
  font-size: 1.08rem;
  margin-bottom: 2rem;
  max-width: 560px;
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-bottom: 2.25rem;
}

.hero-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.88rem;
  color: #e2e8f0;
}

.hero-visual-stack {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.hero-image-frame {
  position: relative;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  height: 195px;
  box-shadow: var(--shadow-lg);
}

.hero-image-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.image-caption {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(9, 15, 29, 0.92), rgba(9, 15, 29, 0));
  padding: 1.5rem 1rem 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: #e2e8f0;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--teal-400);
  flex-shrink: 0;
}

.hero-card {
  background-color: var(--navy-800);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  padding: 1.5rem;
  box-shadow: var(--shadow-lg);
}

.hero-card h3 {
  font-size: 1.12rem;
  margin-bottom: 1.1rem;
  color: var(--teal-400);
}

.hero-card-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}

.hero-card-list li {
  display: flex;
  gap: 0.8rem;
  align-items: flex-start;
}

.mini-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: rgba(20, 184, 166, 0.15);
  color: var(--teal-400);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
}

.hero-card-list strong {
  display: block;
  font-size: 0.92rem;
  color: var(--white);
}

.hero-card-list p {
  font-size: 0.83rem;
  color: #94a3b8;
}

@media (max-width: 960px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
}
</style>
