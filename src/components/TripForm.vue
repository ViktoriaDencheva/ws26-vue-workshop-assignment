<script setup lang="ts">
import { type Trip } from '@/App.vue'
import { useWeatherService } from '@/service/useWeatherService'
import { useTripsStore } from '@/state/useTripsStore'
import { useQuery } from '@tanstack/vue-query'
import { computed, ref, type Ref } from 'vue'
import { useRouter } from 'vue-router'

const tripsStore = useTripsStore()
const router = useRouter()

const formModel: Ref<Trip> = ref({} as Trip)
const errors = ref<Partial<Record<keyof Trip, string>>>({})
const tripLengthString = computed((): '-' | 'short' | 'medium' | 'long' => {
  if (!formModel.value?.length) return '-'
  const len = formModel.value.length
  if (len < 3) return 'short'
  if (len < 14) return 'medium'
  return 'long'
})

const today = new Date().toISOString().slice(0, 10)

const validateForm = (): boolean => {
  errors.value = {}
  if (!formModel.value.name) {
    errors.value.name = 'Name is required'
  } else if (formModel.value.name.length < 2) {
    errors.value.name = 'Name must be at least 2 characters'
  }
  if (!formModel.value.date) {
    errors.value.date = 'Date is required'
  } else if (formModel.value.date > today) {
    errors.value.date = 'Date cannot be later than today'
  }
  return Object.keys(errors.value).length === 0
}

const submitHandler = () => {
  if (!validateForm()) {
    return
  }
  tripsStore.addTrip(formModel.value)
  router.push('/')
}

const weatherService = useWeatherService();
const enabled = computed(() => !!formModel.value.name);
const { isFetching, data: geolocationInfo } = useQuery({
  queryKey: ['geolocation', formModel.value.name],
  queryFn: () => weatherService.getGeoLocationFromName(formModel.value.name ?? ''),
  enabled,
  staleTime: 2 * 60 * 1000,
});
</script>

<template>
  <form @submit.prevent="submitHandler">
    <div>
      <label for="tripName">Trip Name</label>
      <input @input="validateForm" id="tripName" type="text" v-model="formModel.name" />
      <p v-if="errors.name" class="error">{{ errors.name }}</p>
    </div>
    <div>
      <label for="tripDescription">Description</label>
      <textarea id="tripDescription" maxlength="200" v-model="formModel.description" />
    </div>
    <div>
      <label for="tripDate">Start Date</label>
      <input @input="validateForm" id="tripDate" type="date" :max="today" v-model="formModel.date" />
      <p v-if="errors.date" class="error">{{ errors.date }}</p>
    </div>
    <div>
      <label for="tripLength">Length (in days)</label>
      <input id="tripLength" type="number" min="1" v-model.number="formModel.length" />
    </div>
    <button type="submit">Submit</button>
  </form>

  <p>Trip "{{ formModel.name }}" will be created.</p>
  <p>Trip is {{ tripLengthString }}</p>
  <p>Geocoordinates <span v-if="isFetching">Loading...</span><span v-else>{{ geolocationInfo }}</span></p>
</template>

<style scoped>
.error {
  color: #c62828;
}
</style>

<styles scoped></styles>
