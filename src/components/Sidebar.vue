<script setup lang="ts"></script>

<template>
  <aside class="sidebar">
    <div class="logo">
      <img src="/Logotipo.png" alt="logo" />
      <h2>EPLog</h2>
    </div>

    <nav>
      <router-link to="/inicio">🏠 Inicio</router-link>

      <router-link to="/cursos"> 📚 Cursos </router-link>

      <router-link to="/recursos"> 📄 Recursos </router-link>

      <router-link to="/progreso"> 📈 Mi Progreso </router-link>

      <router-link to="/perfil"> ⚙️ Mi perfil </router-link>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 220px;
  background: #2953a4;
  color: white;
  display: flex;
  flex-direction: column;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px;
}

.logo img {
  width: 40px;
}

nav {
  display: flex;
  flex-direction: column;
  margin-top: 30px;
}

nav a {
  color: white;
  text-decoration: none;
  padding: 14px 25px;
}

.router-link-active {
  background: rgba(255, 255, 255, 0.2);
}
</style>
