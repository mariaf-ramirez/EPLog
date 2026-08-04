<script setup lang="ts">
defineProps<{
  titulo: string
}>()
</script>

<template>
  <header class="topbar">
    <h2>{{ titulo }}</h2>
  </header>
</template>

<style scoped>
.topbar {
  background: #3470c9;
  color: white;
  padding: 20px 30px;
}

.topbar h2 {
  font-size: 24px;
}
</style>
