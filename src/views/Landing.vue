<script setup lang="ts">
import FooterLanding from '@/components/footerLanding.vue'

import { ref } from 'vue'

const modalActivo = ref('')

const abrirModal = (tipo: string) => {
  modalActivo.value = tipo
}

const cerrarModal = () => {
  modalActivo.value = ''
}
</script>

<template>
  <div class="inicio-container">
    <header class="header-landing">
      <div class="logo">
        <img src="/public/Logotipo.png" alt="EPLog" />
        <h2>EPLog</h2>
      </div>

      <nav class="menu-landing">
        <router-link to="/landing" class="activo">Inicio</router-link>
        <router-link to="/cursosNavbar">Cursos</router-link>
        <router-link to="/recursosNavbar">Recursos</router-link>

        <button class="btn-registro-landing">
          <router-link to="/registrate">Regístrate</router-link>
        </button>

        <button class="btn-login-landing">
          <router-link to="/login">Iniciar Sesión</router-link>
        </button>
      </nav>
    </header>

    <!-- HERO -->
    <section class="hero">
      <h1>Aprende Lógica de Programación</h1>

      <h2>Jugando, Practicando y Descubriendo</h2>

      <button class="btn-empezarLanding">
        <router-link to="/login">¡Empezar Ahora!</router-link>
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

    <FooterLanding />
  </div>
</template>

<style>
@import '/src/assets/landing.css';
</style>
