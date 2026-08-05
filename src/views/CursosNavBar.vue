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
        <router-link to="/cursosNavbar" class="activo">Cursos</router-link>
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
        <h3>Aprende paso a paso</h3>
        <p>Lecciones claras y sencillas que te guian desde lo básico hasta lo avanzado.</p>
      </div>

      <div class="curso">
        <img src="/public/imgCursos2.png" />
        <h3>Actividades interactivas</h3>
        <p>Pon en práctica lo que aprendes con ejercicios dinámicos y entretenidos.</p>
      </div>

      <div class="curso">
        <img src="/public/imgCursos3.png" />
        <h3>Retos y logros</h3>
        <p>Supera desafíos, gana experiencia y desbloquea logros.</p>
      </div>

      <div class="curso">
        <img src="/public/imgCursos4.png" />
        <h3>Acompañamiento con IA</h3>
        <p>Obtén ayuda inteligente cuando tengas dudas y sigue aprendiendo.</p>
      </div>

      <div class="curso">
        <img src="/public/imgCursos5.png" />
        <h3>Sigue tu progreso</h3>
        <p>Visualiza tu avance y continua desde donde lo dejaste.</p>
      </div>
    </section>

    <Footer />
  </div>
</template>

<style>
@import '/src/assets/cursosNavbar.css';
</style>
