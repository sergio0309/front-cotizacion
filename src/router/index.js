import { createRouter, createWebHistory } from 'vue-router'
import Inicio from '@/views/web/Inicio.vue'
import Login from '@/views/auth/Login.vue'
import Perfil from '@/views/admin/perfil/Perfil.vue'

const routes = [
  { path: '/', component: Inicio },
  {
    path: "/auth/login",
    component: Login,
    name: "Login",
    meta: { redirectIfAuth: true }
  },
  {
    path: "/admin/perfil",
    component: Perfil,
    name: "MiPerfil",
    meta: { requireAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("access_token");

  if (to.meta.requireAuth && !token) {
    return next({ name: "Login" });
  }

  if (to.meta.redirectIfAuth && token) {
    return next({ name: "MiPerfil" });
  }

  return next();
})

export default router