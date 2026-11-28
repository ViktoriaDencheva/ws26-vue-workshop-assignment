<script setup lang="ts">
import { useWeatherService } from '@/service/useWeatherService';
import { useTripsStore } from '@/state/useTripsStore';
import { useQuery } from '@tanstack/vue-query';
import { computed } from 'vue';

const props = defineProps<{ id: number }>();
const tripsStore = useTripsStore();
const trip = computed(() => tripsStore.getTripById(props.id));

const weatherService = useWeatherService();
const tripName = computed(() => trip.value?.name ?? '');

const { isFetching, data, error } = useQuery({
  queryKey: ['geolocation', tripName],
  queryFn: () => weatherService.getGeoLocationFromName(tripName.value),
  enabled: computed(() => !!tripName.value),
  staleTime: 2 * 60 * 1000,
});

const location = computed(() => data.value?.results?.[0]);
</script>

<template>
  <p v-if="isFetching">Loading location…</p>
  <p v-else-if="error">Could not load location.</p>
  <p v-else-if="location">
    {{ location.name }}, {{ location.country }}: {{ location.latitude }}, {{ location.longitude }}
  </p>
  <p v-else>Location not found.</p>
</template>

<style scoped></style>