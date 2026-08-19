<script setup>
import { birthday } from '../data/birthday.js'
</script>

<template>
  <header class="header fade-up">
    <div class="medallion" aria-hidden="true">
      <svg viewBox="0 0 120 60" class="medallion__branch medallion__branch--left">
        <path d="M60 30 C46 26 40 18 38 6 M40 12 C34 12 30 16 27 20 M43 20 C37 21 33 25 31 29 M47 26 C41 28 37 31 35 35"
          fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
      </svg>

      <span class="medallion__numeral">25</span>

      <svg viewBox="0 0 120 60" class="medallion__branch medallion__branch--right">
        <path d="M60 30 C74 26 80 18 82 6 M80 12 C86 12 90 16 93 20 M77 20 C83 21 87 25 89 29 M73 26 C79 28 83 31 85 35"
          fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
      </svg>
    </div>

    <p class="eyebrow header__eyebrow">{{ birthday.eyebrow }}</p>
    <h1 class="header__name">{{ birthday.name }}</h1>
    <hr class="divider" />
    <p class="header__verse">{{ birthday.verse }}</p>
  </header>
</template>

<style scoped>
.header {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.medallion {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.rem;
  color: var(--color-gold);
  margin-bottom: 0.5rem;
}

.medallion__numeral {
  font-family: var(--font-display);
  font-size: 5rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--color-wine);
}

.medallion__branch {
  width: 46px;
  height: 24px;
}

.medallion__branch--right {
  transform: scaleX(-1);
}

.header__eyebrow {
  margin-bottom: 0.6rem;
  font-size: 0.9rem;
}

.header__name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2.4rem, 7vw, 2.7rem);
  color: var(--color-wine-dark);
  line-height: 1.15;
}

.header__verse {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 1.5rem;
  color: var(--color-ink-soft);
  max-width: 40ch;
  line-height: 1.5;
  margin-top: 0.2rem;
  white-space: pre-line;
}
</style>
