<script setup lang="ts">
import { useTripsStore } from '@/state/useTripsStore.ts';
import TripListItem from './TripListItem.vue';


const tripsStore = useTripsStore();
//const { tripsInFuture } = tripsStore;

const vHighlight = {
  mounted: (el: HTMLElement) => {
    el.classList.add('is-highlight')
  }
}

const onTripDeleted = (id: number) => {
    tripsStore.removeTrip(id);
}
</script>

<template>
  <ul>
    <TripListItem v-for="trip in tripsStore.trips" :key="trip.id" :trip="trip" @trip-deleted="onTripDeleted" />
  </ul>
  <p v-if="tripsStore.trips.length === 0">There are no trips.</p>
</template>

<style scoped>
ul {
  padding: 0;
}
</style>
