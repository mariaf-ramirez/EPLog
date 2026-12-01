<script setup lang="ts">
import Sidebar from '@/components/Sidebar.vue'
import Topbar from '@/components/Topbar.vue'
import FooterDashboard from '@/components/FooterDashboard.vue'

const entrarCurso = (grado: string) => {
  window.alert(`El contenido del curso de grado ${grado} estará disponible próximamente.`)
}
</script>

<template>
  <div class="layout">
    <Sidebar />
    <main class="contenido-cursos">
      <Topbar titulo="CURSOS" />

      <div class="cursos-grid">
        <div class="curso-card card-naranja">
          <div class="card-interna">
            <h3 class="titulo-curso">
              <i class="fa-solid fa-puzzle-piece"></i>
              <div>
                Lógica de Programación <br />
                Grado Décimo
              </div>
            </h3>

            <p>Crea soluciones organizando ideas y procesos.</p>

            <button class="btn-naranja" @click="entrarCurso('Décimo')">Entrar</button>
          </div>
        </div>

        <div class="curso-card card-morado">
          <div class="card-interna">
            <h3 class="titulo-curso">
              <i class="fa-solid fa-puzzle-piece"></i>
              <div>
                Lógica de Programación <br />
                Grado Undécimo
              </div>
            </h3>

            <p>Crea soluciones organizando ideas y procesos.</p>

            <button class="btn-morado" @click="entrarCurso('Undécimo')">Entrar</button>
          </div>
        </div>
      </div>

      <FooterDashboard />
    </main>
  </div>
</template>

<style>
@import '/src/assets/cursos.css';
</style>
