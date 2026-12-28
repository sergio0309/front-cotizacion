import { createRouter, createWebHistory } from 'vue-router'
import Inicio from '@/views/web/Inicio.vue'
import Login from '@/views/auth/Login.vue'

const routes = [
  { path: '/', component: Inicio },
  {
    path: "/auth/login",
    component: Login
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router