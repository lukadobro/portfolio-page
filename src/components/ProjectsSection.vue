<script setup>
import { computed, ref } from 'vue'
import ProjectCard from './ProjectCard.vue'
import { projects } from '../data/projects.js'

const filters = [
  { label: 'Alle', category: null },
  { label: 'Beruflich', category: 'Berufliches Projekt' },
  { label: 'Studium', category: 'Studienprojekt' },
]
const activeFilter = ref(null)
const visibleProjects = computed(() =>
  activeFilter.value === null
    ? projects
    : projects.filter(project => project.category === activeFilter.value),
)
</script>

<template>
  <section id="projects" class="projects" aria-labelledby="projects-title">
    <div class="projects__container">
      <h2 id="projects-title">Projekte</h2>
      <div class="projects__filters" role="group" aria-label="Projekte nach Kategorie filtern">
        <button
          v-for="filter in filters"
          :key="filter.label"
          type="button"
          :aria-pressed="activeFilter === filter.category"
          @click="activeFilter = filter.category"
        >
          {{ filter.label }}
        </button>
      </div>
      <p class="projects__count" role="status">
        {{ visibleProjects.length }} von {{ projects.length }} Projekten
      </p>
      <div class="projects__grid">
        <ProjectCard v-for="project in visibleProjects" :key="project.id" :project="project" />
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

.projects__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.projects__filters button {
  min-height: 2.75rem;
  max-width: 100%;
  padding: 0.625rem 1rem;
  border: 1px solid #526467;
  border-radius: 0.25rem;
  background: transparent;
  color: #b6c3c7;
  font: inherit;
  line-height: 1.5;
  overflow-wrap: anywhere;
  cursor: pointer;
}

.projects__filters button:hover {
  border-color: #78d5c5;
  color: #eef3f4;
}

.projects__filters button[aria-pressed="true"] {
  border-color: #78d5c5;
  background: #78d5c5;
  color: #101719;
}

.projects__filters button:focus-visible {
  outline: 2px solid #78d5c5;
  outline-offset: 4px;
}

.projects__count {
  margin: 1rem 0 1.5rem;
  color: #b6c3c7;
  font-size: 0.875rem;
  line-height: 1.5;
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
