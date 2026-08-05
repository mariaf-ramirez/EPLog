<script setup lang="ts">
import Footer from '@/components/footerLanding.vue'
</script>

<template>
  <div class="recursos-container">
    <!-- HEADER -->
    <header class="header-recursosNavbar">
      <div class="logo">
        <img src="/public/Logotipo.png" alt="EPLog" />
        <h2>EPLog</h2>
      </div>

      <nav class="menu-recursosNavbar">
        <router-link to="/landing">Inicio</router-link>

        <router-link to="/cursosNavbar"> Cursos </router-link>

        <router-link to="/recursosNavbar" class="activo"> Recursos </router-link>

        <button class="btn-login-recursosNavbar">
          <router-link to="/login"> Iniciar Sesión </router-link>
        </button>
      </nav>
    </header>

    <!-- HERO -->

    <section class="hero-recursos">
      <h1>Recursos para impulsar tu aprendizaje</h1>

      <p>
        En EPLog tienes acceso a diferentes herramientas y materiales que te ayudarán a aprender de
        manera más fácil y divertida.
      </p>
    </section>

    <!-- TARJETAS -->

    <section class="recursosNavbar-grid">
      <div class="recursoNavbar-card">
        <img src="/public/imgRecursos1.png" />
        <h3>Guías ilustradas</h3>
        <p>Explicaciones claras y visuales para comprender mejor cada tema.</p>
      </div>

      <div class="recursoNavbar-card">
        <img src="/public/imgRecursos2.png" />
        <h3>Ejemplos interactivos</h3>
        <p>Observa cómo se resuelven problemas paso a paso con ejemplos prácticos.</p>
      </div>

      <div class="recursoNavbar-card">
        <img src="/public/imgRecursos3.png" />
        <h3>Material de apoyo</h3>
        <p>Videos y recursos visuales que facilitan tu aprendizaje.</p>
      </div>

      <div class="recursoNavbar-card">
        <img src="/public/imgRecursos4.png" />
        <h3>Ejercicios prácticos</h3>
        <p>Actividades diseñadas para poner a prueba tu lógica y habilidades.</p>
      </div>

      <div class="recursoNavbar-card">
        <img src="/public/imgRecursos5.png" />
        <h3>Asistente inteligente</h3>
        <p>Obtén orientación y respuestas a tus dudas cuando lo necesites.</p>
      </div>

      <div class="recursoNavbar-card">
        <img src="/public/imgRecursos6.png" />
        <h3>Plantillas y herramientas</h3>
        <p>Recursos listos para usar que te ayudan a organizar tus ideas.</p>
      </div>
    </section>

    <Footer />
  </div>
</template>

<style>
@import '/src/assets/recursosNavbar.css';
</style>
