<script setup>
import { birthday } from '../data/birthday.js'
</script>

<template>
  <div class="photo-wrap fade-up">
    <div class="photo-frame">
      <img :src="birthday.photo2" :alt="`Foto de ${birthday.name}`" class="photo" />
    </div>
  </div>
</template>

<style scoped>
.photo-wrap {
  display: flex;
  justify-content: center;
  margin: 1.6rem 0 1.4rem;
  animation-delay: 0.1s;
}

.photo-frame {
  width: 260px;
  height: 260px;
  border-radius: var(--radius-lg);
  padding: 6px;
  background: linear-gradient(135deg, var(--color-gold-light), var(--color-gold) 60%, var(--color-wine));
  box-shadow: var(--shadow-soft);
}

@media (min-width: 480px) {
  .photo-frame {
    width: 320px;
    height: 320px;
  }
}

.photo {
  width: 100%;
  height: 100%;
  border-radius: var(--radius-md);
  object-fit: cover;
  display: block;
  border: 3px solid var(--color-card);
  background: var(--color-bg-2);
}
</style>
