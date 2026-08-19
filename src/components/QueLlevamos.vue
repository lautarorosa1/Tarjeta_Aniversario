<template>
  <h2 class="price-box__title">¿QUE LLEVAMOS?</h2>
  <div class="price-box fade-up">
    <span class="price-box__label">COMIDA Y BEBIDA</span>
    <span class="price-box__value">{{ "Para Compartir" }}</span>
  </div>
</template>

<style scoped>
.price-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.35rem;
  max-width: 340px;
  margin: 0 auto var(--space-section);
  background: linear-gradient(160deg, #fffaf1, #f8efdd);
  border: 1.5px solid var(--color-gold);
  border-radius: var(--radius-md);
  padding: 1.1rem 1rem;
  box-shadow: var(--shadow-soft);
}

.price-box__title {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--color-wine-dark);
  text-align: center;
  margin-bottom: 0.8rem;
}

.price-box__label {
  font-size: 1.5rem;
  color: var(--color-ink-soft);
  font-weight: 500;
}

.price-box__value {
  font-family: var(--font-display);
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--color-wine);
}
</style>