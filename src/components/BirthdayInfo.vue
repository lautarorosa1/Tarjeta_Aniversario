<script setup>
import { birthday } from '../data/birthday.js'
</script>

<template>
  <section class="info fade-up">
    <p class="eyebrow info__eyebrow">celebremos juntos</p>

    <div class="info__grid">
      <div class="info__box">
        <span class="info__label">Fecha</span>
        <span class="info__value">{{ birthday.date }}</span>
      </div>
      <div class="info__box">
        <span class="info__label">misa</span>
        <span class="info__value">{{ birthday.time }}</span>
      </div>
      <div class="info__box">
        <span class="info__label">Lugar</span>
        <span class="info__value">{{ birthday.location }}</span>
        <a
          :href="birthday.mapsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--outline"
        >
          Ver ubicación
        </a>
      </div>
      <div class="info__box">
        <span class="info__label">Cena</span>
        <span class="info__value">{{ "Auditorio del Colegio" }}</span>
        <span>(Luego de la misa)</span>
      </div>
      
    </div>
  </section>
</template>

<style scoped>
.info {
  text-align: center;
  margin-bottom: var(--space-section);
}

.info__eyebrow {
  display: block;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

.info__title {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-wine-dark);
  margin-bottom: 1.3rem;
}

.info__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.7rem;
  margin: 0 0 1.5rem;
}

.info__box {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.5rem;
  background: linear-gradient(160deg, #fffaf1, #f8efdd);
  border: 1.5px solid rgba(176, 141, 87, 0.35);
  border-radius: var(--radius-md);
  padding: 1.4rem 1.2rem;
  box-shadow: var(--shadow-soft);
  transition: transform 0.15s ease, box-shadow 0.2s ease;
}

@media (hover: hover) {
  .info__box:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-card);
  }
}

.info__box--full {
  grid-column: 1 / -1;
}

.info__icon {
  font-size: 2rem;
}

.info__label {
  font-size: 2rem;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--color-ink-soft);
  font-weight: 600;
}

.info__value {
  font-family: var(--font-display);
  font-size: 1.35rem;
  color: var(--color-wine-dark);
  font-weight: 700;
  line-height: 1.3;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.85rem 1.6rem;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  border: none;
  transition: transform 0.15s ease, box-shadow 0.2s ease, background 0.2s ease;
  min-height: 48px;
}

.btn:active {
  transform: scale(0.97);
}

@media (hover: hover) {
  .btn:hover {
    box-shadow: var(--shadow-soft);
  }
}

.btn--outline {
  background: transparent;
  color: var(--color-wine);
  border: 1.5px solid var(--color-wine);
}

@media (hover: hover) {
  .btn--outline:hover {
    background: var(--color-wine);
    color: #fff;
  }
}
</style>