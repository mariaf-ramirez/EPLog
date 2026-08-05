<script setup lang="ts">
import FooterInicio from '@/components/footerInicio.vue'

import { ref } from 'vue'
import { useRouter } from 'vue-router'

const modalActivo = ref('')

const abrirModal = (tipo: string) => {
  modalActivo.value = tipo
}

const cerrarModal = () => {
  modalActivo.value = ''
}

const router = useRouter()

const cerrarSesion = () => {
  localStorage.removeItem('token')

  router.push('/login')
}
</script>

<template>
  <div class="inicio-container">
    <!-- HEADER -->
    <header class="header-inicio">
      <div class="logo">
        <img src="/public/Logotipo.png" alt="EPLog" />
        <h2>EPLog</h2>
      </div>

      <nav class="menu-inicio">
        <router-link to="/inicio">Inicio</router-link>
        <router-link to="/cursos">Cursos</router-link>
        <router-link to="/recursos">Recursos</router-link>
        <router-link to="/progreso">Progreso</router-link>
        <router-link to="/perfil">Perfil</router-link>
        <button class="btn-logout" @click="cerrarSesion">↪</button>
      </nav>
    </header>

    <!-- HERO -->
    <section class="hero">
      <h1>Aprende Lógica de Programación</h1>
      <h2>Jugando, Practicando y Descubriendo</h2>

      <button class="btn-empezar">
        <router-link to="/cursos">¡Empezar Ahora!</router-link>
      </button>

      <div class="botones-info">
        <button class="btn-beneficios" @click="abrirModal('beneficios')">Beneficios</button>

        <button class="btn-guia" @click="abrirModal('guia')">Guía</button>

        <button class="btn-funciona" @click="abrirModal('funciona')">Cómo funciona</button>
      </div>
    </section>

    <!-- MODAL -->
    <div v-if="modalActivo" class="overlay" @click="cerrarModal">
      <div class="modal-card" @click.stop>
        <h2 v-if="modalActivo === 'beneficios'">🚀 Beneficios</h2>

        <h2 v-if="modalActivo === 'guia'">📖 Guía</h2>

        <h2 v-if="modalActivo === 'funciona'">⚙️ Cómo funciona</h2>

        <!-- BENEFICIOS -->
        <ul v-if="modalActivo === 'beneficios'">
          <li>Aprende desde cero.</li>
          <li>Retos interactivos.</li>
          <li>Proyectos reales.</li>
          <li>Avance por niveles.</li>
        </ul>

        <!-- GUIA -->
        <ul v-if="modalActivo === 'guia'">
          <li>Crear cuenta.</li>
          <li>Elegir curso.</li>
          <li>Resolver ejercicios.</li>
          <li>Avanzar de nivel.</li>
        </ul>

        <!-- FUNCIONA -->
        <ul v-if="modalActivo === 'funciona'">
          <li>Aprende conceptos.</li>
          <li>Practica ejercicios.</li>
          <li>Completa retos.</li>
          <li>Visualiza tu progreso.</li>
        </ul>

        <button class="btn-cerrar" @click="cerrarModal">Cerrar</button>
      </div>
    </div>
    <FooterInicio />
  </div>
</template>

<style>
@import '/src/assets/inicio.css';
</style>
