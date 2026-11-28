import { defineStore } from "pinia";
//import { trips as mockTrips } from '../_mockData_/trips';
import type { Trip } from "@/App.vue";
//import { computed, ref } from "vue";
import { ref } from "vue";


const STORAGE_KEY = 'trips';

function loadTrips(): Trip[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
        return [];
    }
    try {
        return JSON.parse(stored) as Trip[];
    } catch {
        return [];
    }
}

export const useTripsStore = defineStore('trips', () => {
    const trips = ref<Trip[]>(loadTrips());

   function saveTrips() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(trips.value));
    }

    function getTripById(id: number): Trip | undefined {
        return trips.value.find((trip) => trip.id === id);
    }

    // function removeTrip(id: number)
    // function addTrip(id: number)
    function addTrip(trip: Omit<Trip, 'id'>): Trip {
        const newTrip: Trip = { ...trip, id: Date.now() };
        trips.value = [...trips.value, newTrip];
        saveTrips();
        return newTrip;
    }

    function removeTrip(id: number) {
        trips.value = trips.value.filter((trip) => trip.id !== id);
        saveTrips();
    }

    //return { trips, getTripById, tripsInFuture };
    return { trips, getTripById, addTrip, removeTrip };
})