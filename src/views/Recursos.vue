<script setup lang="ts">
import Sidebar from '@/components/Sidebar.vue'
import Topbar from '@/components/Topbar.vue'
import FooterDashboard from '@/components/FooterDashboard.vue'

const abrirRecurso = (tipo: string) => {
  window.alert(`La sección de ${tipo} estará disponible próximamente.`)
}
</script>

<template>
  <div class="layout">
    <Sidebar />

    <main class="contenido-recursos">
      <Topbar titulo="RECURSOS" />

      <section class="recursos-grid">
        <div class="card naranja">
          <h3>
            <i class="fa-solid fa-circle-play"></i>
            Videos
          </h3>
          <p>Aprende paso a paso de forma visual.</p>
          <button @click="abrirRecurso('videos')">Entrar</button>
        </div>

        <div class="card morado">
          <h3>
            <i class="fa-solid fa-file-pdf"></i>
            Documentos PDF
          </h3>
          <p>Lleva el conocimiento siempre contigo.</p>
          <button @click="abrirRecurso('pdf')">Entrar</button>
        </div>

        <div class="card verde">
          <h3>
            <i class="fa-solid fa-list-check"></i>
            Ejercicios resueltos
          </h3>
          <p>Refuerza tu lógica practicando.</p>
          <button @click="abrirRecurso('ejercicios')">Entrar</button>
        </div>

        <div class="card azul">
          <h3>
            <i class="fa-solid fa-globe"></i>
            Links páginas oficiales
          </h3>
          <p>Explora fuentes confiables y seguras.</p>
          <button @click="abrirRecurso('links')">Entrar</button>
        </div>
      </section>

      <FooterDashboard />
    </main>
  </div>
</template>

<style>
@import '/src/assets/recursos.css';
</style>
