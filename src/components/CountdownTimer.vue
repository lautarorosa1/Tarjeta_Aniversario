<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { birthday } from '../data/birthday.js'

const target = new Date(birthday.eventDateISO).getTime()
const now = ref(Date.now())
let intervalId = null

onMounted(() => {
  intervalId = setInterval(() => {
    now.value = Date.now()
  }, 1000)
})

onUnmounted(() => {
  clearInterval(intervalId)
})

const remaining = computed(() => Math.max(target - now.value, 0))

const days = computed(() => Math.floor(remaining.value / (1000 * 60 * 60 * 24)))
const hours = computed(() => Math.floor((remaining.value / (1000 * 60 * 60)) % 24))
const minutes = computed(() => Math.floor((remaining.value / (1000 * 60)) % 60))
const seconds = computed(() => Math.floor((remaining.value / 1000) % 60))

const pad = (n) => String(n).padStart(2, '0')
</script>

<template>
  <div class="countdown fade-up">
    <div class="countdown__item">
      <span class="countdown__value">{{ days }}</span>
      <span class="countdown__label">días</span>
    </div>
    <div class="countdown__item">
      <span class="countdown__value">{{ pad(hours) }}</span>
      <span class="countdown__label">hs</span>
    </div>
    <div class="countdown__item">
      <span class="countdown__value">{{ pad(minutes) }}</span>
      <span class="countdown__label">min</span>
    </div>
    <div class="countdown__item">
      <span class="countdown__value">{{ pad(seconds) }}</span>
      <span class="countdown__label">seg</span>
    </div>
  </div>
</template>

<style scoped>
.countdown {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 0.4rem;
  animation-delay: 0.2s;
}

.countdown__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 56px;
  padding: 0.55rem 0.4rem;
  border-radius: var(--radius-sm);
  background: linear-gradient(160deg, #fffaf1, #f6ebd8);
  border: 1px solid rgba(176, 141, 87, 0.35);
}

@media (min-width: 480px) {
  .countdown__item {
    min-width: 66px;
    padding: 0.7rem 0.5rem;
  }
}

.countdown__value {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 2.8rem;
  color: var(--color-wine);
  line-height: 1;
}

.countdown__label {
  font-size: 0.9rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-ink-soft);
  margin-top: 0.3rem;
}
</style>
