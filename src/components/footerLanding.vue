<script setup lang="ts"></script>

<template>
  <footer class="footer">
    <div class="footer-contenido">
      <div class="mision">
        <p>
          Nuestra misión es despertar el pensamiento lógico y analítico a través de experiencias
          lúdicas, brindando a cualquier persona, en cualquier lugar, la oportunidad de aprender y
          fortalecer las bases de la programación de manera gratuita, divertida y accesible.
        </p>
      </div>

      <div class="enlaces">
        <h4>Enlaces útiles</h4>
        <router-link to="/landing"><p>Inicio</p></router-link>
        <router-link to="/cursosNavbar"><p>Cursos</p></router-link>
        <router-link to="/recursosNavbar"><p>Recursos</p></router-link>
        <router-link to="/login"><p>Iniciar Sesión</p></router-link>
      </div>

      <div class="contacto">
        <h4>Contacto</h4>

        <p>eplog.oficial@gmail.com</p>

        <div class="red-social">
          <img src="/youtube.png" alt="YouTube" />
          <a href="https://youtube.com/@eplog-2026?si=hItlLFA7J-JB5rku" target="_blank">YouTube</a>
        </div>

        <div class="red-social">
          <img src="/github.png" alt="GitHub" />
          <a href="https://github.com/mariaf-ramirez/Ejercicios-pr-cticos---EPLog" target="_blank"
            >GitHub</a
          >
        </div>
      </div>
    </div>

    <div class="copyright">© 2026 EPLog — Educación en Programación y Lógica.</div>
  </footer>
</template>

<style>
@import '@/assets/footerLanding.css';
</style>
