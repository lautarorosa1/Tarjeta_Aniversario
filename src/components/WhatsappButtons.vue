<script setup>
import { birthday } from '../data/birthday.js'
import { whatsappUrl } from '../utils/whatsapp.js'
</script>

<template>
  <section class="rsvp fade-up">
    <h2 class="rsvp__title">¿Vas a venir?</h2>
    <p class="rsvp__text">Confirmá tu asistencia por WhatsApp.</p>
    <a
      :href="whatsappUrl(birthday.confirmMessage)"
      target="_blank"
      rel="noopener noreferrer"
      class="btn btn--whatsapp"
    >
      <svg class="btn__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.6 14.2c-.24.66-1.4 1.27-1.93 1.34-.5.07-1.02.1-3.28-.68-2.77-.96-4.6-3.72-4.74-3.9-.14-.18-1.14-1.52-1.14-2.9s.72-2.05.98-2.33c.26-.28.56-.35.75-.35h.53c.17 0 .4-.06.62.48.24.58.8 2 .87 2.14.07.14.11.31.02.5-.09.18-.14.29-.28.45-.14.16-.28.35-.4.47-.14.14-.29.28-.13.55.16.28.71 1.18 1.53 1.92 1.05.94 1.94 1.24 2.22 1.38.28.14.44.12.6-.07.16-.19.68-.79.86-1.06.18-.28.36-.23.6-.14.24.09 1.53.72 1.79.85.26.14.43.2.5.31.07.12.07.65-.17 1.31Z"/>
      </svg>
      Confirmar asistencia
    </a>
  </section>

  <h2 class="price-box__title">VALOR DE LA TARJETA</h2>
  <div class="price-box fade-up">
    <span class="price-box__label">MAYORES +11 AÑOS</span>
    <span class="price-box__value">{{ "$18.000" }}</span>
  </div>

  <section class="receipt fade-up">
    <p class="receipt__pay">
      Para abonar, transferir a <strong>{{ birthday.alias }}</strong><br />
      Titular: {{ birthday.titular }}
    </p>
    <h2 class="receipt__title">Enviar comprobante</h2>
    <p class="receipt__text">
      Una vez realizado el pago, podés enviar el comprobante por WhatsApp.
    </p>

    <a
      :href="whatsappUrl(birthday.receiptMessage)"
      target="_blank"
      rel="noopener noreferrer"
      class="btn btn--outline-wa"
    >
      <svg class="btn__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.6 14.2c-.24.66-1.4 1.27-1.93 1.34-.5.07-1.02.1-3.28-.68-2.77-.96-4.6-3.72-4.74-3.9-.14-.18-1.14-1.52-1.14-2.9s.72-2.05.98-2.33c.26-.28.56-.35.75-.35h.53c.17 0 .4-.06.62.48.24.58.8 2 .87 2.14.07.14.11.31.02.5-.09.18-.14.29-.28.45-.14.16-.28.35-.4.47-.14.14-.29.28-.13.55.16.28.71 1.18 1.53 1.92 1.05.94 1.94 1.24 2.22 1.38.28.14.44.12.6-.07.16-.19.68-.79.86-1.06.18-.28.36-.23.6-.14.24.09 1.53.72 1.79.85.26.14.43.2.5.31.07.12.07.65-.17 1.31Z"/>
      </svg>
      Enviar comprobante por WhatsApp
    </a>
  </section>
</template>

<style scoped>
.rsvp,
.receipt {
  text-align: center;
  margin-bottom: var(--space-section);
}

.rsvp__title,
.receipt__title {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-wine-dark);
  margin-bottom: 0.5rem;
}

.rsvp__text,
.receipt__text {
  font-size: 1.15rem;
  color: var(--color-ink-soft);
  margin-bottom: 1.4rem;
  line-height: 1.5;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  width: 100%;
  max-width: 340px;
  padding: 0.95rem 1.4rem;
  border-radius: 999px;
  font-size: 1.3rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  border: none;
  transition: transform 0.15s ease, box-shadow 0.2s ease, background 0.2s ease;
  min-height: 52px;
}

.btn:active {
  transform: scale(0.97);
}

.btn__icon {
  width: 35px;
  height: 35px;
  flex-shrink: 0;
}

.btn--whatsapp {
  background: var(--color-whatsapp);
  color: #fff;
  box-shadow: 0 12px 24px -10px rgba(47, 168, 79, 0.55);
}

@media (hover: hover) {
  .btn--whatsapp:hover {
    background: #279143;
  }
}

.btn--outline-wa {
  background: transparent;
  color: var(--color-whatsapp);
  border: 1.5px solid var(--color-whatsapp);
}

@media (hover: hover) {
  .btn--outline-wa:hover {
    background: var(--color-whatsapp);
    color: #fff;
  }
}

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

.receipt__pay {
  font-size: 1.2rem;
  color: var(--color-ink);
  background: linear-gradient(160deg, #fffaf1, #f8efdd);
  border: 1px solid rgba(176, 141, 87, 0.3);
  border-radius: var(--radius-sm);
  padding: 0.8rem 1rem;
  margin-bottom: 1.2rem;
  line-height: 1.5;
}
</style>