<script setup lang="ts">
import Footer from '@/components/footerLanding.vue'
</script>

<template>
  <div class="cursos-container">
    <header class="header-cursosNavbar">
      <div class="logo">
        <img src="/public/Logotipo.png" alt="EPLog" />
        <h2>EPLog</h2>
      </div>

      <nav class="menu-cursosNavbar">
        <router-link to="/landing">Inicio</router-link>
        <router-link to="/cursosNavbar"  class="activo">Cursos</router-link>
        <router-link to="/recursosNavbar">Recursos</router-link>

        <button class="btn-login-cursosNavbar">
          <router-link to="/login"> Iniciar Sesión </router-link>
        </button>
      </nav>
    </header>

    <section class="hero-cursos">
      <h1>Cursos que despiertan tu lógica</h1>

      <p>En EPLog aprenderás paso a paso con una metodología divertida, práctica e interactiva.</p>

      <div class="intro-card">
        <img src="/public/img-cursos.png" alt="Aprender" />

        <div>
          <h2>Aprende jugando, practica resolviendo y mejora cada día.</h2>

          <p>
            Nuestros cursos están diseñados para desarrollar el pensamiento lógico y construir bases
            sólidas para la programación.
          </p>
        </div>
      </div>
    </section>

    <section class="cursos">
      <div class="curso">
        <img src="/public/imgCursos1.png" />
        <h3>Algoritmos</h3>
        <p>Aprende a resolver problemas paso a paso.</p>
      </div>

      <div class="curso">
        <img src="/public/imgCursos2.png" />
        <h3>Variables</h3>
        <p>Guarda y manipula información.</p>
      </div>

      <div class="curso">
        <img src="/public/imgCursos3.png" />
        <h3>Condicionales</h3>
        <p>Toma decisiones con if y else.</p>
      </div>

      <div class="curso">
        <img src="/public/imgCursos4.png" />
        <h3>Ciclos</h3>
        <p>Automatiza tareas repetitivas.</p>
      </div>

      <div class="curso">
        <img src="/public/imgCursos5.png" />
        <h3>Funciones</h3>
        <p>Organiza mejor tu código.</p>
      </div>
    </section>

    <Footer />
  </div>
</template>

<style>
@import '/src/assets/cursosNavbar.css';
</style>
