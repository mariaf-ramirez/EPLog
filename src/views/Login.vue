<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="app-login">
    <!-- Logo -->
    <div class="logo-login">
      <img src="/public/Logotipo.png" alt="EPLog" />
      <h2>EPLog</h2>
    </div>

    <!-- Card -->
    <div class="contenido-centrado">
      <div class="card-login">
        <a class="btn-volver" @click="router.go(-1)"
          ><img src="/public/back-white.png" alt="Volver"
        /></a>

        <h1>Iniciar Sesión</h1>

        <div class="campo">
          <label>Correo Electrónico</label>
          <input type="email" placeholder="ejemplo@example.com" />
        </div>

        <div class="campo">
          <label>Contraseña</label>

          <div class="password-container">
            <input type="password" placeholder="••••••••" />

            <img src="/public/eyes-off-white.png" alt="Ver contraseña" class="icon-eye" />
          </div>
        </div>

        <p class="nota">Mínimo 8 caracteres, incluye mayúscula, minúscula, número y símbolo.</p>

        <p class="nota-centro">
          ¿No tienes cuenta?
          <router-link to="/registrate"> Regístrate </router-link>
        </p>

        <button class="btn-login">
          <router-link to="/registrate"> INICIAR SESIÓN </router-link>
        </button>
      </div>
    </div>
  </div>
</template>

<style>
@import '@/assets/login.css';
</style>
