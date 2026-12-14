<script setup>
import AppNavigation from './components/AppNavigation.vue'
import AboutSection from './components/AboutSection.vue'
import TechStackSection from './components/TechStackSection.vue'
import DeveloperJourneySection from './components/DeveloperJourneySection.vue'
import ContactSection from './components/ContactSection.vue'
import AppFooter from './components/AppFooter.vue'
import HeroParticles from './components/HeroParticles.vue'
</script>

<template>
  <HeroParticles />
  <AppNavigation />
  <main>
    <section id="start" class="hero" aria-labelledby="hero-title">
      <div class="hero__content">
        <p class="hero__eyebrow">Persönliches Entwickler-Portfolio</p>
        <h1 id="hero-title">Luka <span>Dobrosavljevic</span></h1>
        <p class="hero__role">Full-Stack Developer</p>
      </div>
    </section>
    <AboutSection />
    <TechStackSection />
    <DeveloperJourneySection />
    <ContactSection />
  </main>
  <AppFooter />
</template>
