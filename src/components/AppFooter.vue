<template>
  <footer class="footer">
    <div class="footer__container">
      <p>© 2026 Luka Dobrosavljevic</p>
      <a href="#start">Zurück nach oben</a>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 1.5rem clamp(1.5rem, 6vw, 6rem);
  border-top: 1px solid #293638;
  color: #b6c3c7;
  font-size: 0.875rem;
  line-height: 1.6;
}

.footer__container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  max-width: 72rem;
  margin-inline: auto;
  overflow-wrap: anywhere;
}

p {
  margin: 0;
}

a {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding-block: 0.5rem;
  color: #b6c3c7;
  text-underline-offset: 0.2em;
}

a:hover {
  color: #78d5c5;
}

a:focus-visible {
  outline: 2px solid #78d5c5;
  outline-offset: 4px;
  border-radius: 0.25rem;
}
</style>
