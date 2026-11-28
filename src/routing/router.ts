import TripDetailPage from "@/pages/TripDetailPage.vue"
import TripForm from "@/pages/TripFormPage.vue"
import TripOverview from "@/pages/TripOverviewPage.vue"
import TripInfo from "@/components/TripInfo.vue"
import TripWeather from "@/components/TripWeather.vue"
import { createRouter, createWebHashHistory, type RouteRecordRaw } from "vue-router"

const routes: RouteRecordRaw[] = [
    { name: 'home', path: '/', component: TripOverview },
    {
        path: '/trip/:id',
        component: TripDetailPage,
        props: (route) => ({ id: Number(route.params.id) }),
       
        children: [
            { path: '', redirect: (to) => `/trip/${to.params.id}/info` },
            { name: 'trip-info', path: 'info', component: TripInfo, props: (route) => ({ id: Number(route.params.id) }) },
            { name: 'trip-weather', path: 'weather', component: TripWeather, props: (route) => ({ id: Number(route.params.id) }) },
        ],
    },

    { name: 'form', path: '/trip-form', component: TripForm }
]

export const router = createRouter({
    routes,
    history: createWebHashHistory()
})
