<script setup></script>

<template>
  <footer class="footer fade-up">
    <p class="footer__main">¡Te espero!</p>
    <p class="footer__sub">Gracias por ser parte de este día tan especial.</p>

    <svg class="footer__ornament" viewBox="0 0 120 30" aria-hidden="true">
      <path
        d="M10 15 C30 5, 45 25, 60 15 C75 5, 90 25, 110 15"
        fill="none"
        stroke="currentColor"
        stroke-width="1.4"
        stroke-linecap="round"
      />
      <circle cx="60" cy="15" r="2.6" fill="currentColor" />
    </svg>
  </footer>
</template>

<style scoped>
.footer {
  text-align: center;
  padding-top: 0.4rem;
}

.footer__main {
  font-family: var(--font-display);
  font-size: 2.0rem;
  font-weight: 700;
  color: var(--color-wine-dark);
  margin-bottom: 0.4rem;
}

.footer__sub {
  font-size: 1.2rem;
  color: var(--color-ink-soft);
}

.footer__ornament {
  width: 110px;
  height: 26px;
  color: var(--color-gold);
  margin-top: 1.2rem;
}
</style>
