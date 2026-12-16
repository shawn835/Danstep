<script setup>
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import ProcessSection from './components/ProcessSection.vue'
import ImpactSection from './components/ImpactSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'

const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <div class="site-wrapper">
    <Navbar @navigate="scrollToSection" />
    <main>
      <HeroSection @navigate="scrollToSection" />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <ImpactSection />
      <ContactSection />
    </main>
    <SiteFooter @navigate="scrollToSection" />
  </div>
</template>
