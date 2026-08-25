<script setup>
import { RouterLink, RouterView } from 'vue-router'

const menu = [
  { label: 'Inicio', to: '/' },
  { label: 'Productos', to: '/productos' },
  { label: 'Productores', to: '/productores' },
  { label: 'Contactos', to: '/contactos' }
]
</script>

<template>
  <header>
    <div class="logo">Mercado Ñuble Digital</div>

    <nav aria-label="Navegación principal">
      <RouterLink
        v-for="item in menu"
        :key="item.to"
        :to="item.to"
        exact-active-class="active"
      >
        {{ item.label }}
      </RouterLink>
    </nav>
  </header>

  <main>
    <RouterView />
  </main>
</template>
