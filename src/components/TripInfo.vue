<script setup lang="ts">
import { useTripsStore } from '@/state/useTripsStore';
import { useLengthTransform } from '@/logic/useLengthTransform';
import { computed } from 'vue';


const props = defineProps<{ id: number }>();
const tripsStore = useTripsStore();

const trip = computed(() => tripsStore.getTripById(props.id));

const { getTripLengthString } = useLengthTransform();
</script>

<template>
  <div v-if="trip">
    <p>Description: {{ trip.description || '-' }}</p>
    <p>Date: {{ trip.date }}</p>
    <p v-if="trip.length">Days: {{ trip.length }} ({{ getTripLengthString(trip.length) }})</p>
  </div>
</template>

<style scoped></style>