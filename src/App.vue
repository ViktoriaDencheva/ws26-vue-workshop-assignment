<script setup lang="ts">
import { RouterView } from 'vue-router';

export interface Trip {
  id: number
  name: string
  description: string
  date: string
  length: number
}
</script>

<template>
  <main class="container">
    <RouterView />
  </main>
</template>

<style>
form .error {
  margin-top: -0.75rem;
  margin-bottom: 1rem;
  color: #c62828;
  font-size: 0.875rem;
}
</style>