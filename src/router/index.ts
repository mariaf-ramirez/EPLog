import { createRouter, createWebHashHistory } from 'vue-router'
import Inicio from '@/views/Inicio.vue'
import Landing from '@/views/Landing.vue'
import Login from '@/views/Login.vue'
import Registrate from '@/views/Registrate.vue'
import Cursos from '@/views/Cursos.vue'
import Recursos from '@/views/Recursos.vue'
import Progreso from '@/views/MiProgreso.vue'
import CursosNavBar from '@/views/CursosNavBar.vue'
import RecursosNavBar from '@/views/RecursosNavBar.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: 'inicio',
    },
    {
      path: '/inicio',
      name: 'inicio',
      component: Inicio,
    },
    {
      path: '/landing',
      name: 'landing',
      component: Landing,
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
    },
    {
      path: '/registrate',
      name: 'registrate',
      component: Registrate,
    },
    {
      path: '/cursos',
      name: 'cursos',
      component: Cursos,
    },
    {
      path: '/recursos',
      name: 'recursos',
      component: Recursos,
    },
    {
      path: '/progreso',
      name: 'progreso',
      component: Progreso,
    },
    {
      path: '/cursosNavbar',
      name: 'cursosNavbar',
      component: CursosNavBar,
    },
    {
      path: '/recursosNavbar',
      name: 'recursosNavbar',
      component: RecursosNavBar,
    },
  ],
})

export default router
