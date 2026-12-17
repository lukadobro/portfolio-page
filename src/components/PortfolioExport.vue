<script setup>
import { computed, ref } from 'vue'
import { projects } from '../data/projects.js'

const trigger = ref(null)
const dialog = ref(null)
const selectedIds = ref([])
const selectedProjects = computed(() =>
  projects.filter(project => selectedIds.value.includes(project.id)),
)
const busy = ref(false)
const error = ref('')

function openDialog() {
  if (busy.value) return
  selectedIds.value = projects.map(project => project.id)
  error.value = ''
  dialog.value.showModal()
}

async function download() {
  if (busy.value || !selectedProjects.value.length) return

  busy.value = true
  error.value = ''
  try {
    const { generatePortfolioPdf } = await import('../utils/generatePortfolioPdf.js')
    if (!dialog.value?.open) return

    const pdf = generatePortfolioPdf(selectedProjects.value)
    pdf.save('Luka_Dobrosavljevic_Portfolio.pdf')
    dialog.value.close()
  } catch {
    error.value = 'Das PDF konnte nicht erstellt werden. Bitte lade die Seite neu und versuche es erneut.'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <button ref="trigger" class="export" type="button" aria-haspopup="dialog" :aria-disabled="busy" @click="openDialog">
    Portfolio als PDF herunterladen
  </button>
  <dialog ref="dialog" aria-labelledby="export-title" aria-describedby="export-help" @close="trigger.focus()">
    <form @submit.prevent="download">
      <h3 id="export-title">Portfolio als PDF</h3>
      <p id="export-help">Wähle mindestens ein Projekt für dein PDF aus.</p>
      <fieldset :disabled="busy">
        <legend>Projektauswahl</legend>
        <label v-for="project in projects" :key="project.id">
          <input v-model="selectedIds" type="checkbox" :value="project.id">
          {{ project.name }}
        </label>
      </fieldset>
      <p role="status">{{ selectedProjects.length }} von {{ projects.length }} Projekten ausgewählt</p>
      <p v-if="error" role="alert">{{ error }}</p>
      <div class="actions">
        <button type="button" @click="dialog.close()">Abbrechen</button>
        <button type="submit" :disabled="busy || !selectedProjects.length">
          {{ busy ? 'PDF wird erstellt …' : 'PDF erstellen' }}
        </button>
      </div>
    </form>
  </dialog>
</template>

<style scoped>
.export {
  display: block;
  margin: 2rem auto 0;
  color: #78d5c5;
}

dialog {
  width: min(32rem, 92vw);
  max-height: 90dvh;
  padding: clamp(1rem, 4vw, 2rem);
  background: #101719;
  color: #eef3f4;
  border: 1px solid #526467;
  border-radius: 0.75rem;
  overflow-wrap: anywhere;
}

dialog::backdrop {
  background: rgb(0 0 0 / 70%);
}

h3 {
  margin: 0;
  font-size: 1.5rem;
}

p {
  margin-block: 0.75rem;
  color: #b6c3c7;
  line-height: 1.5;
}

[role="alert"] {
  color: #ffb8ae;
}

fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

legend {
  padding: 0;
  color: #78d5c5;
  font-weight: 600;
}

label, .actions {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}

label {
  min-height: 2.75rem;
  padding-block: 0.5rem;
  cursor: pointer;
}

input {
  flex: none;
  width: 1.125rem;
  height: 1.125rem;
  margin: 0;
  accent-color: #78d5c5;
}

.actions {
  flex-wrap: wrap;
  justify-content: flex-end;
}

button {
  min-height: 2.75rem;
  max-width: 100%;
  padding: 0.625rem 1rem;
  border: 1px solid #526467;
  border-radius: 0.5rem;
  background: #101719;
  color: inherit;
  font: inherit;
  overflow-wrap: anywhere;
  cursor: pointer;
}

button[type="submit"] {
  background: #78d5c5;
  color: #101719;
  font-weight: 600;
}

button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

button:enabled:hover {
  border-color: #78d5c5;
  box-shadow: 0 0 0 1px #78d5c5;
}

:focus-visible {
  outline: 3px solid #78d5c5;
  outline-offset: 3px;
}

@media (max-width: 30rem) {
  .actions button {
    width: 100%;
  }
}
</style>
