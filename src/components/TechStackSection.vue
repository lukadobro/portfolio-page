<script setup>
const categories = [
  {
    id: 'backend',
    title: 'Backend & Datenbanken',
    technologies: ['C#', '.NET', 'SQL', 'Entity Framework', 'Dapper'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    technologies: ['JavaScript', 'Vue.js'],
  },
  {
    id: 'tools',
    title: 'APIs & Tools',
    technologies: ['REST-APIs', 'Docker'],
  },
]
</script>

<template>
  <section id="technologies" class="technologies" aria-labelledby="technologies-title">
    <div class="technologies__container">
      <h2 id="technologies-title">Technologien</h2>
      <p class="technologies__intro">
        Technologien und Werkzeuge, mit denen ich in der Softwareentwicklung gearbeitet habe.
      </p>
      <div class="technologies__grid">
        <section
          v-for="category in categories"
          :key="category.id"
          class="technologies__category"
          :aria-labelledby="`technology-category-${category.id}`"
        >
          <h3 :id="`technology-category-${category.id}`">{{ category.title }}</h3>
          <ul class="technologies__tags">
            <li v-for="technology in category.technologies" :key="technology">
              {{ technology }}
            </li>
          </ul>
        </section>
      </div>
    </div>
  </section>
</template>

<style scoped>
.technologies {
  scroll-margin-top: 6rem;
  padding: clamp(3rem, 8vw, 7rem) clamp(1.5rem, 6vw, 6rem);
  border-top: 1px solid #293638;
}

.technologies__container {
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

.technologies__intro {
  max-width: 65ch;
  margin: 1.5rem 0 clamp(2rem, 5vw, 3rem);
  color: #b6c3c7;
  font-size: clamp(1rem, 1.3vw, 1.125rem);
  line-height: 1.8;
}

.technologies__grid {
  display: grid;
  gap: 1.5rem;
}

.technologies__category {
  min-width: 0;
  padding: clamp(1.25rem, 3vw, 2rem);
  border: 1px solid #293638;
  border-radius: 0.5rem;
  overflow-wrap: anywhere;
}

h3 {
  margin: 0 0 1.5rem;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.5;
}

.technologies__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.technologies__tags li {
  max-width: 100%;
  padding: 0.375rem 0.75rem;
  border: 1px solid #3b5553;
  border-radius: 0.25rem;
  background: #182725;
  color: #bce4dc;
  font-size: 0.9375rem;
  line-height: 1.5;
}

@media (width >= 48rem) {
  .technologies__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (width >= 64rem) {
  .technologies__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
