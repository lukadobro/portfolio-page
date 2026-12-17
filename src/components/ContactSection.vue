<script setup>
import { contact } from '../data/profile.js'
</script>

<template>
  <section id="contact" class="contact" aria-labelledby="contact-title">
    <div class="contact__container">
      <h2 id="contact-title">Kontakt</h2>
      <div class="contact__content">
        <p class="contact__intro">Lass uns vernetzen.</p>
        <p class="contact__description">
          Du möchtest mehr über meine Projekte und meine Arbeit als Softwareentwickler erfahren?
          Ich freue mich über eine Kontaktaufnahme über LinkedIn.
        </p>
        <div class="contact__actions">
          <a
            class="contact__link contact__link--primary"
            :href="contact.LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn (öffnet in neuem Tab)"
          >LinkedIn</a>
          <a
            class="contact__link"
            :href="contact.GitHub"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (öffnet in neuem Tab)"
          >GitHub</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  scroll-margin-top: 6rem;
  padding: clamp(3rem, 8vw, 7rem) clamp(1.5rem, 6vw, 6rem);
  border-top: 1px solid #293638;
}

.contact__container {
  display: grid;
  gap: clamp(2rem, 5vw, 4rem);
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

.contact__content {
  min-width: 0;
  max-width: 65ch;
  overflow-wrap: break-word;
}

.contact__intro {
  margin: 0 0 1.5rem;
  font-size: clamp(1.25rem, 2vw, 1.5rem);
  line-height: 1.5;
}

.contact__description {
  margin: 0;
  color: #b6c3c7;
  font-size: clamp(1rem, 1.3vw, 1.125rem);
  line-height: 1.8;
}

.contact__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2rem;
}

.contact__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  max-width: 100%;
  padding: 0.625rem 1.25rem;
  border: 1px solid #526467;
  border-radius: 0.25rem;
  color: #eef3f4;
  line-height: 1.5;
  text-decoration: none;
}

.contact__link--primary {
  border-color: #78d5c5;
  background: #78d5c5;
  color: #101719;
}

.contact__link:hover {
  border-color: #78d5c5;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.contact__link--primary:hover {
  background: #bce4dc;
}

.contact__link:focus-visible {
  outline: 2px solid #78d5c5;
  outline-offset: 4px;
}

@media (width >= 64rem) {
  .contact__container {
    grid-template-columns: 1fr 2fr;
    align-items: start;
  }
}
</style>
