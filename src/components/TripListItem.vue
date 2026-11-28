<script setup lang="ts">
import type { Trip } from '@/App.vue';
import { useLengthTransform } from '@/logic/useLengthTransform';
import { RouterLink } from 'vue-router';

const props = defineProps<{
    trip: Trip
}>();

const tripLengthTransform = useLengthTransform();

const emit = defineEmits<{
  (e: 'trip-deleted', id: number): void
}>()

const onDelete = () => {
  console.log('trip delete', props.trip.id);
  emit('trip-deleted', props.trip.id);
}
</script>

<template>
  <li class="trip-card">
    <div class="trip-info">
      <RouterLink class="trip-name" :to="`/trip/${props.trip.id}`">{{ props.trip.name }}</RouterLink>
      <span v-if="props.trip.description" class="trip-meta">{{ props.trip.description }}</span>
      <span class="trip-meta">{{ props.trip.date }}</span>
    </div>
    <div class="trip-actions">
      <button class="delete" @click="onDelete()">Delete</button>
    </div>
  </li>
</template>

<style scoped>
.trip-card {
  list-style: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  margin-bottom: 0.75rem;
  border: 1px solid var(--pico-muted-border-color);
  border-radius: var(--pico-border-radius);
  background: var(--pico-card-background-color);
}

.trip-info {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.trip-name {
  font-weight: 600;
  font-size: 1.1rem;
}

.trip-meta {
  color: var(--pico-muted-color);
  font-size: 0.9rem;
}

.trip-actions button {
  margin: 0;
  padding: 0.35rem 0.8rem;
  font-size: 0.85rem;
}

.trip-actions .delete {
  background: #c62828;
  border-color: #c62828;
  color: #fff;
}
</style>
