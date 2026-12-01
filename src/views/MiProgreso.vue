<script setup lang="ts">
import { ref } from 'vue'
import Sidebar from '@/components/Sidebar.vue'
import Topbar from '@/components/Topbar.vue'
import FooterDashboard from '@/components/FooterDashboard.vue'

const progreso = ref(0)
</script>

<template>
  <div class="layout">
    <Sidebar />

    <main class="contenido-miProgreso">
      <Topbar titulo="MI PROGRESO" />

      <section class="progreso-content">
        <h3>#Tema en el que van</h3>

        <div class="barra-container">
          <div class="barra">
            <div class="barra-fill" :style="{ width: progreso + '%' }"></div>
          </div>

          <span>{{ progreso }}% completado</span>
        </div>

        <div class="criterios-card">
          <h2>Criterios:</h2>

          <div class="criterio">
            <div class="icono ico-verde">⭐</div>
            <p>
              <strong>Logros alcanzados:</strong>
              “Has completado 5 de 12 temas”.
            </p>
          </div>

          <div class="criterio">
            <div class="icono ico-azul">🏅</div>
            <p>
              <strong>Nivel de práctica:</strong>
              “Has resuelto 20 ejercicios prácticos”.
            </p>
          </div>

          <div class="criterio">
            <div class="icono ico-morado">🎯</div>
            <p>
              <strong>Próxima meta:</strong>
              “Completar el tema de Condicionales”.
            </p>
          </div>
        </div>
      </section>

      <FooterDashboard />
    </main>
  </div>
</template>

<style>
@import '/src/assets/progreso.css';
</style>
