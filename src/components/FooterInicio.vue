<script setup lang="ts"></script>

<template>
  <footer class="footer">
    <div class="footer-contenido">
      <div class="mision">
        <p>
          Nuestra misiÃ³n es despertar el pensamiento lÃ³gico y analÃ­tico a travÃ©s de experiencias
          lÃºdicas, brindando a cualquier persona, en cualquier lugar, la oportunidad de aprender y
          fortalecer las bases de la programaciÃ³n de manera gratuita, divertida y accesible.
        </p>
      </div>

      <div class="enlaces">
        <h4>Enlaces Ãºtiles</h4>
        <router-link to="/inicio"><p>Inicio</p></router-link>
        <router-link to="/cursos"><p>Cursos</p></router-link>
        <router-link to="/recursos"><p>Recursos</p></router-link>
        <router-link to="/login"><p>Iniciar SesiÃ³n</p></router-link>
      </div>

      <div class="contacto">
        <h4>Contacto</h4>

        <p>info.eplog@gmail.com</p>

        <div class="red-social">
          <img src="/youtube.png" alt="YouTube" />
          <a href="https://youtube.com" target="_blank">YouTube</a>
        </div>

        <div class="red-social">
          <img src="/github.png" alt="GitHub" />
          <a href="https://github.com" target="_blank">GitHub</a>
        </div>
      </div>
    </div>

    <div class="copyright">Â© 2026 EPLog â€” EducaciÃ³n en ProgramaciÃ³n y LÃ³gica.</div>
  </footer>
</template>

<style>
@import '@/assets/footerLanding.css';
</style>

