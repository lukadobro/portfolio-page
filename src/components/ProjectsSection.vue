<script setup>
import ProjectCard from './ProjectCard.vue'
import { projects } from '../data/projects.js'
</script>

<template>
  <section id="projects" class="projects" aria-labelledby="projects-title">
    <div class="projects__container">
      <h2 id="projects-title">Projekte</h2>
      <div class="projects__grid">
        <ProjectCard v-for="project in projects" :key="project.id" :project="project" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  scroll-margin-top: 6rem;
  padding: clamp(3rem, 8vw, 7rem) clamp(1.5rem, 6vw, 6rem);
  border-top: 1px solid #293638;
}

.projects__container {
  max-width: 72rem;
  margin-inline: auto;
}

h2 {
  margin: 0 0 clamp(2rem, 5vw, 3rem);
  color: #78d5c5;
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 650;
  line-height: 1.2;
  letter-spacing: -0.03em;
}

.projects__grid {
  display: grid;
  gap: 1.5rem;
}

@media (width >= 64rem) {
  .projects__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
