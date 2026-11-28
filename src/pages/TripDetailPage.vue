<script setup lang="ts">
import { useTripsStore } from '@/state/useTripsStore';
import { computed } from 'vue';
import { RouterLink, RouterView } from 'vue-router';

const props = defineProps<{ id: number }>();
const tripsStore = useTripsStore();
const trip = computed(() => tripsStore.getTripById(props.id));
</script>

<template>
  <template v-if="trip">
    <h2>{{ trip.name }}</h2>
    <nav class="tabs">
      <RouterLink :to="`/trip/${props.id}/info`">Info</RouterLink>
      <RouterLink :to="`/trip/${props.id}/weather`">Weather</RouterLink>
    </nav>
    <RouterView />
  </template>
  <template v-else>
    <h2>Trip not found</h2>
    <p>No trip with ID {{ props.id }}.</p>
  </template>
  <RouterLink to="/">← Back</RouterLink>
</template>

<style scoped>
.tabs {
  justify-content: flex-start;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid var(--pico-muted-border-color);
}

.tabs a {
  padding: 0.5rem 1rem;
  margin-bottom: -1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  color: var(--pico-muted-color);
}

.tabs a.router-link-active {
  border-bottom-color: var(--pico-primary);
  color: var(--pico-primary);
  font-weight: 600;
}
</style>