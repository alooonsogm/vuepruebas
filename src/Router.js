import { createRouter, createWebHistory } from "vue-router";

import HomeComponent from './components/HomeComponent.vue'
import MbappeComponent from './components/MbappeComponent.vue'
import MusicaComponent from './components/MusicaComponent.vue'

const myArray = [
    {path: "/", component: HomeComponent},
    {path: "/mbappe", component: MbappeComponent},
    {path: "/musica", component: MusicaComponent},
]

const router = createRouter({
    history: createWebHistory(),
    routes: myArray
})

export default router;