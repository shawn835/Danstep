<script setup>
import { Building2, Award, AlertTriangle, Leaf } from 'lucide-vue-next'
</script>

<template>
  <section id="about" class="section bg-white">
    <div class="container about-grid">
      <div class="about-text">
        <span class="section-eyebrow">About Danstep Co. Ltd</span>
        <h2>Turning Nairobi’s Electronic Waste Challenge into Circular Value.</h2>
        <p>
          Kenya’s digital economy is expanding rapidly—and with it comes thousands of tonnes of
          retired computers, phones, printers, and household appliances every year. When discarded
          through informal channels, toxic fractions pollute soil and water while valuable
          hardware and metals are lost.
        </p>
        <p>
          Operating from our established facility in Nairobi County,
          <strong>Danstep Co. Ltd</strong> bridges that gap. With years of hands-on operational
          experience, we give organizations and residents an organised, safe, and fully documented
          way to dispose of end-of-life electronics.
        </p>

        <div class="about-pillars">
          <div class="pillar">
            <Building2 :size="20" class="text-teal" />
            <div>
              <strong>Established Nairobi Facility</strong>
              <span>Dedicated sorting, storage, and technical assessment space.</span>
            </div>
          </div>
          <div class="pillar">
            <Award :size="20" class="text-teal" />
            <div>
              <strong>Regulatory &amp; Safety Standards</strong>
              <span>Aligned with Kenyan environmental &amp; occupational safety rules.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Facility Visual + Problem vs Solution Card -->
      <div class="about-visual-col">
        <div class="about-image-frame">
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80"
            alt="Sorted electronic circuit boards and hardware components ready for recovery"
            loading="lazy"
          />
        </div>

        <div class="comparison-card">
          <div class="comp-block comp-problem">
            <div class="comp-header">
              <AlertTriangle :size="18" />
              <span>The Risk of Informal Disposal</span>
            </div>
            <ul>
              <li>Soil and groundwater contamination from lead, mercury &amp; batteries</li>
              <li>Working computers crushed or burned instead of refurbished</li>
              <li>Zero audit trail or compliance proof for corporate IT assets</li>
            </ul>
          </div>

          <div class="comp-divider"></div>

          <div class="comp-block comp-solution">
            <div class="comp-header">
              <Leaf :size="18" />
              <span>The Danstep Integrated Standard</span>
            </div>
            <ul>
              <li>Tracked digital intake and verifiable disposal documentation</li>
              <li>Dedicated repair workshop extending hardware lifecycles</li>
              <li>Safe material recovery &amp; licensed hazardous fraction transfer</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 3rem;
  align-items: center;
}

.about-text p {
  color: var(--slate-600);
  margin-bottom: 1rem;
}

.about-pillars {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.15rem;
  margin-top: 1.75rem;
}

.pillar {
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  background-color: var(--slate-50);
  padding: 1rem;
  border-radius: 10px;
  border: 1px solid var(--slate-200);
}

.pillar strong {
  display: block;
  font-size: 0.92rem;
  color: var(--navy-900);
}

.pillar span {
  font-size: 0.83rem;
  color: var(--slate-600);
}

.about-visual-col {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.about-image-frame {
  border-radius: 14px;
  overflow: hidden;
  height: 175px;
  border: 1px solid var(--slate-200);
  box-shadow: var(--shadow-sm);
}

.about-image-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.comparison-card {
  background-color: var(--slate-50);
  border: 1px solid var(--slate-200);
  border-radius: 14px;
  padding: 1.6rem;
  box-shadow: var(--shadow-md);
}

.comp-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 0.96rem;
  margin-bottom: 0.65rem;
}

.comp-problem .comp-header {
  color: #b45309;
}

.comp-solution .comp-header {
  color: var(--teal-600);
}

.comp-block ul {
  padding-left: 1.2rem;
  color: var(--slate-700);
  font-size: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.comp-divider {
  height: 1px;
  background-color: var(--slate-200);
  margin: 1.2rem 0;
}

@media (max-width: 960px) {
  .about-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .about-pillars {
    grid-template-columns: 1fr;
  }
}
</style>
