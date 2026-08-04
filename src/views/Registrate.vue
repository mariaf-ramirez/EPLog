<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="app-registro">
    <!-- Logo -->
    <div class="logo-login">
      <img src="/public/Logotipo.png" alt="EPLog" />
      <h2>EPLog</h2>
    </div>

    <!-- Card -->
    <div class="contenido-centrado">
      <div class="card-registro">
        <a class="btn-volver" @click="router.go(-1)"
          ><img src="/public/back-white.png" alt="Volver"
        /></a>

        <h1>Regístrate</h1>

        <div class="campo">
          <label>Nombre Completo</label>
          <input type="text" placeholder="Juan Pérez" />
        </div>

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

        <div class="campo">
          <label>Confirmar Contraseña</label>

          <div class="password-container">
            <input type="password" placeholder="••••••••" />

            <img src="/public/eyes-off-white.png" alt="Ver contraseña" class="icon-eye" />
          </div>
        </div>

        <p class="nota">Mínimo 8 caracteres, incluye mayúscula, minúscula, número y símbolo.</p>

        <button class="btn-registro">REGÍSTRATE</button>

        <p class="nota-centro">
          ¿Ya tienes cuenta?
          <router-link to="/login"> Inicia sesión </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<style>
@import '/src/assets/registrate.css';
</style>
