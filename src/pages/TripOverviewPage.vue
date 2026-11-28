<script setup lang="ts">
import TripList from '@/components/TripList.vue';
import { RouterLink } from 'vue-router';
</script>

<template>
  <header class="page-header">
    <h1>Trip Overview</h1>
    <RouterLink role="button" to="/trip-form">+ Add new trip</RouterLink>
  </header>
  <TripList />
</template>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.page-header h1 {
  margin: 0;
}
</style>