import { createRouter, createWebHistory } from 'vue-router'
import Inicio from '@/views/web/Inicio.vue'

const routes = [
  { path: '/', component: Inicio }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router