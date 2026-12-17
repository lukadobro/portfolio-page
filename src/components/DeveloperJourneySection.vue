<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { projects } from '../data/projects.js'
import PortfolioExport from './PortfolioExport.vue'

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
const activeStation = ref(projects[0].id)

async function openStation(id, button) {
  if (id === activeStation.value) return

  const top = button.getBoundingClientRect().top
  let scrollY = window.scrollY
  activeStation.value = id
  await nextTick()

  // Nur die Verschiebung durch das Zuklappen ausgleichen. Eigenes Scrollen hat Vorrang.
  function keepPosition() {
    if (activeStation.value !== id || !button.isConnected || window.scrollY !== scrollY) return

    const shift = button.getBoundingClientRect().top - top
    if (Math.abs(shift) >= 0.5) window.scrollBy({ top: shift, behavior: 'instant' })
    scrollY = window.scrollY
    if (button.closest('ul').getAnimations({ subtree: true }).length) {
      requestAnimationFrame(keepPosition)
    }
  }

  keepPosition()
}

watch(visibleProjects, (visible) => {
  if (!visible.some(project => project.id === activeStation.value)) {
    activeStation.value = visible[0]?.id ?? null
  }
})
</script>

<template>
  <section id="projects" class="journey" aria-labelledby="journey-title">
    <div class="journey__container">
      <h2 id="journey-title">Projekte &amp; Erfahrungen</h2>
      <p class="journey__intro">Einblicke in meine Erfahrungen und Projekte.</p>
      <p class="journey__note">Thematisch angeordnet, keine chronologische Reihenfolge.</p>
      <div class="journey__filters" role="group" aria-label="Projekte nach Kategorie filtern">
        <button
          v-for="filter in filters"
          :key="filter.label"
          type="button"
          :aria-pressed="activeFilter === filter.category"
          @click="activeFilter = filter.category"
        >{{ filter.label }}</button>
      </div>
      <p class="journey__count" role="status">
        {{ visibleProjects.length }} von {{ projects.length }} Projekten
      </p>
      <ul class="journey__timeline">
        <li
          v-for="project in visibleProjects"
          :key="project.id"
          class="journey__station"
          :class="{ 'journey__station--active': activeStation === project.id }"
        >
          <div class="journey__card">
            <h3>
              <button
                :id="`journey-button-${project.id}`"
                type="button"
                :aria-expanded="activeStation === project.id"
                :aria-controls="`journey-detail-${project.id}`"
                @click="openStation(project.id, $event.currentTarget)"
              >
                <span class="journey__title">{{ project.name }}</span>
                <span class="journey__subtitle">{{ project.category }}</span>
                <span class="journey__preview">{{ project.description.split(/(?<=[.!?])\s/)[0] }}</span>
                <span class="journey__indicator" aria-hidden="true">{{ activeStation === project.id ? '−' : '+' }}</span>
              </button>
            </h3>
            <div
              :id="`journey-detail-${project.id}`"
              class="journey__detail"
              role="region"
              :aria-labelledby="`journey-button-${project.id}`"
              :aria-hidden="activeStation !== project.id"
              :inert="activeStation !== project.id"
            >
              <div class="journey__detail-inner">
                <div class="journey__body">
                  <p>{{ project.description }}</p>
                  <h4>Meine Rolle</h4>
                  <p>{{ project.role }}</p>
                  <ul class="journey__tags" aria-label="Verwendete Technologien">
                    <li v-for="technology in project.technologies" :key="technology">{{ technology }}</li>
                  </ul>
                  <p v-if="project.status" class="journey__status">{{ project.status }}</p>
                </div>
              </div>
            </div>
          </div>
        </li>
      </ul>
      <PortfolioExport />
    </div>
  </section>
</template>

<style scoped>
.journey {
  scroll-margin-top: 6rem;
  padding: clamp(3rem, 8vw, 7rem) clamp(1.5rem, 6vw, 6rem);
  border-top: 1px solid #293638;
}

.journey__container {
  max-width: 72rem;
  margin-inline: auto;
}

h2 {
  margin: 0;
  color: #78d5c5;
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 650;
  line-height: 1.2;
  letter-spacing: -0.03em;
}

.journey__intro {
  margin: 1.5rem 0 0.5rem;
  color: #b6c3c7;
  font-size: clamp(1rem, 1.3vw, 1.125rem);
  line-height: 1.8;
}

.journey__note {
  margin: 0 0 clamp(2rem, 5vw, 3rem);
  color: #b6c3c7;
  font-size: 0.875rem;
  line-height: 1.6;
}

.journey__timeline {
  position: relative;
  display: grid;
  gap: 2rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.journey__timeline::before {
  content: "";
  position: absolute;
  inset-block: 0;
  left: 0.5rem;
  width: 1px;
  background: #3b5553;
}

.journey__station {
  position: relative;
  min-width: 0;
  padding-left: 2rem;
}

.journey__station::before {
  content: "";
  position: absolute;
  top: 2rem;
  left: 0.5rem;
  z-index: 1;
  width: 0.875rem;
  height: 0.875rem;
  border: 2px solid #526467;
  border-radius: 50%;
  background: #101719;
  transform: translate(-50%, -50%);
}

.journey__card {
  position: relative;
  min-width: 0;
  border: 1px solid #293638;
  border-radius: 0.5rem;
  background: #101719;
}

.journey__card::before {
  content: "";
  position: absolute;
  top: 2rem;
  left: -1.5rem;
  width: 1.5rem;
  height: 1px;
  background: #3b5553;
}

.journey__station--active::before {
  border-color: #78d5c5;
  background: #78d5c5;
}

.journey__station--active .journey__card {
  border-color: #78d5c5;
}

h3 {
  margin: 0;
}

.journey__card button {
  position: relative;
  display: block;
  width: 100%;
  min-height: 2.75rem;
  padding: 1.5rem 3rem 1.5rem 1.25rem;
  border: 0;
  border-radius: 0.5rem;
  background: transparent;
  color: #eef3f4;
  font: inherit;
  text-align: left;
  overflow-wrap: anywhere;
  cursor: pointer;
}

.journey__card button:hover .journey__title {
  color: #78d5c5;
}

button:focus-visible {
  outline: 2px solid #78d5c5;
  outline-offset: 4px;
}

.journey__title {
  display: block;
  font-size: clamp(1.125rem, 2vw, 1.375rem);
  font-weight: 600;
  line-height: 1.4;
}

.journey__subtitle {
  display: block;
  margin-top: 0.5rem;
  color: #b6c3c7;
  font-size: 0.9375rem;
  font-weight: 400;
  line-height: 1.6;
}

.journey__preview {
  display: block;
  margin-top: 1rem;
  color: #b6c3c7;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.8;
}

.journey__indicator {
  position: absolute;
  top: 1.5rem;
  right: 1.25rem;
  color: #78d5c5;
  font-size: 1.25rem;
  font-weight: 400;
  line-height: 1.4;
}

.journey__detail {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 250ms ease, visibility 0s 250ms;
}

.journey__station--active .journey__detail {
  grid-template-rows: 1fr;
  visibility: visible;
  transition-delay: 0s;
}

.journey__detail-inner {
  min-height: 0;
  overflow: hidden;
}

.journey__body {
  padding: 0 1.25rem 1.5rem;
  color: #b6c3c7;
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.journey__body p {
  margin: 0;
}

h4 {
  margin: 1.5rem 0 0.5rem;
  color: #eef3f4;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.5;
}

.journey__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem;
  margin: 1.5rem 0 0;
  padding: 0;
  list-style: none;
}

.journey__tags li {
  max-width: 100%;
  padding: 0.375rem 0.75rem;
  border: 1px solid #3b5553;
  border-radius: 0.25rem;
  background: #182725;
  color: #bce4dc;
  font-size: 0.9375rem;
  line-height: 1.5;
}

.journey__body .journey__status {
  margin-top: 1.5rem;
  font-size: 0.875rem;
}

.journey__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.journey__filters button {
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

.journey__filters button:hover {
  border-color: #78d5c5;
  color: #eef3f4;
}

.journey__filters button[aria-pressed="true"] {
  border-color: #78d5c5;
  background: #78d5c5;
  color: #101719;
}

.journey__count {
  margin: 1rem 0 1.5rem;
  color: #b6c3c7;
  font-size: 0.875rem;
  line-height: 1.5;
}

@media (width >= 900px) {
  .journey__timeline::before,
  .journey__station::before {
    left: 50%;
  }

  .journey__station {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 4rem minmax(0, 1fr);
    padding-left: 0;
  }

  .journey__card {
    grid-column: 1;
  }

  .journey__card::before {
    right: -2rem;
    left: auto;
    width: 2rem;
  }

  .journey__station:nth-child(even) .journey__card {
    grid-column: 3;
  }

  .journey__station:nth-child(even) .journey__card::before {
    right: auto;
    left: -2rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .journey__detail {
    transition: none;
  }
}
</style>
