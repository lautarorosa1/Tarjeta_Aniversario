<script setup>
import BirthdayCard from './components/BirthdayCard.vue'
</script>

<template>
  <main class="page">
    <BirthdayCard />
  </main>
</template>

<style scoped>
.page {
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 1.25rem 0.9rem 3rem;
}

@media (min-width: 640px) {
  .page {
    padding: 3.5rem 1.5rem 4rem;
  }
}
</style>
