<script setup>
import BirthdayHeader from './BirthdayHeader.vue'
import BirthdayPhoto2 from './BirthdayPhoto2.vue'
import BirthdayPhoto from './BirthdayPhoto.vue'
import CountdownTimer from './CountdownTimer.vue'
import BirthdayInfo from './BirthdayInfo.vue'
import WhatsappButtons from './WhatsappButtons.vue'
import BirthdayFooter from './BirthdayFooter.vue'
import QueLlevamos from './QueLlevamos.vue'
import { useRole } from '../composable/useRole.js'

const { role } = useRole()
</script>

<template>
  <article class="card">
    <div class="card__ornament card__ornament--top" aria-hidden="true"></div>

    <BirthdayHeader />
    <BirthdayPhoto />
    <CountdownTimer />

    <hr class="card__divider" />

    <BirthdayInfo />

    <hr class="card__divider" />
        
    <WhatsappButtons v-if="role === 's'" />

    <QueLlevamos v-if="role !== 's'" />

    <hr class="card__divider" />

    <BirthdayPhoto2 />

    <BirthdayFooter />

    <div class="card__ornament card__ornament--bottom" aria-hidden="true"></div>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  width: 100%;
  max-width: 560px;
  background: var(--color-card);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
  padding: 0.5rem 1.4rem 2.2rem;
  overflow: hidden;
  border: 1px solid rgba(176, 141, 87, 0.25);
}

@media (min-width: 480px) {
  .card {
    padding: 3rem 2.4rem 2.6rem;
  }
}

.card__divider {
  width: 100%;
  height: 1px;
  border: none;
  margin: var(--space-section) 0;
  background: linear-gradient(90deg, transparent, rgba(176, 141, 87, 0.4), transparent);
}

.card__ornament {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(176, 141, 87, 0.16) 0%, transparent 70%);
  pointer-events: none;
}

.card__ornament--top {
  top: -110px;
}

.card__ornament--bottom {
  bottom: -110px;
}
</style>
