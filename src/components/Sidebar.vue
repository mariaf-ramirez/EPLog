<script setup lang="ts"></script>

<template>
  <aside class="sidebar">
    <!-- Logo -->
    <div class="logo">
      <img src="/Logotipo.png" alt="Logo EPLog" />
      <h2>EPLog</h2>
    </div>

    <!-- Título -->
    <p class="menu-title">Menú</p>

    <!-- Menú -->
    <nav>
      <router-link to="/inicio">
        <i class="fa-solid fa-house"></i>
        <span>Inicio</span>
      </router-link>

      <router-link to="/cursos">
        <i class="fa-solid fa-book-open"></i>
        <span>Cursos</span>
      </router-link>

      <router-link to="/recursos">
        <i class="fa-solid fa-file-lines"></i>
        <span>Recursos</span>
      </router-link>

      <router-link to="/progreso">
        <i class="fa-solid fa-chart-column"></i>
        <span>Mi progreso</span>
      </router-link>

      <router-link to="/perfil">
        <i class="fa-solid fa-gear"></i>
        <span>Mi perfil</span>
      </router-link>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;

  width: 250px;
  height: 100vh;

  background: #2d56a7;
  color: white;

  display: flex;
  flex-direction: column;

  box-shadow: 3px 0 10px rgba(0, 0, 0, 0.15);
  z-index: 1000;
}

/* Logo */

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 25px;
}

.logo img {
  width: 55px;
  height: 55px;
}

.logo h2 {
  font-size: 2rem;
  font-weight: bold;
}

/* Título */

.menu-title {
  margin: 20px 25px 15px;
  font-size: 18px;
  color: rgba(255, 255, 255, 0.8);
}

/* Navegación */

nav {
  display: flex;
  flex-direction: column;
  flex: 1;
}

/* Links */

nav a {
  display: flex;
  align-items: center;
  gap: 18px;

  width: 100%;
  padding: 16px 25px;

  color: white;
  text-decoration: none;

  transition: 0.25s ease;
  box-sizing: border-box;
}

/* Hover */

nav a:hover {
  background: rgba(255, 255, 255, 0.12);
}

/* Página activa */

.router-link-active {
  background: rgba(255, 255, 255, 0.18);
  border-left: 5px solid #8fd6ff;
}

/* Iconos */

nav i {
  width: 24px;
  text-align: center;
  font-size: 20px;
}

/* Texto */

nav span {
  font-size: 18px;
  font-weight: 500;
}
</style>
