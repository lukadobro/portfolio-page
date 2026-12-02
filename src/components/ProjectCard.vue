<script setup>
defineProps({
  project: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="project-card" :aria-labelledby="`project-${project.id}`">
    <header>
      <p class="project-card__category">{{ project.category }}</p>
      <h3 :id="`project-${project.id}`">{{ project.name }}</h3>
    </header>
    <p>{{ project.description }}</p>
    <dl>
      <dt>Meine Rolle</dt>
      <dd>{{ project.role }}</dd>
    </dl>
    <ul class="project-card__tags" aria-label="Verwendete Technologien">
      <li v-for="technology in project.technologies" :key="technology">{{ technology }}</li>
    </ul>
    <p v-if="project.status" class="project-card__status">{{ project.status }}</p>
  </article>
</template>

<style scoped>
.project-card {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-width: 0;
  padding: clamp(1.25rem, 3vw, 2rem);
  border: 1px solid #293638;
  border-radius: 0.5rem;
  color: #b6c3c7;
  line-height: 1.8;
  overflow-wrap: anywhere;
}

p,
h3,
dl,
dd {
  margin: 0;
}

.project-card__category {
  margin-bottom: 0.75rem;
  color: #78d5c5;
  font-size: 0.875rem;
}

h3 {
  color: #eef3f4;
  font-size: clamp(1.25rem, 2vw, 1.5rem);
  font-weight: 600;
  line-height: 1.4;
}

dt {
  margin-bottom: 0.5rem;
  color: #eef3f4;
  font-weight: 600;
}

.project-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem;
  margin: auto 0 0;
  padding: 0;
  list-style: none;
}

.project-card__tags li {
  max-width: 100%;
  padding: 0.375rem 0.75rem;
  border: 1px solid #3b5553;
  border-radius: 0.25rem;
  background: #182725;
  color: #bce4dc;
  font-size: 0.9375rem;
  line-height: 1.5;
}

.project-card__status {
  font-size: 0.875rem;
}
</style>
