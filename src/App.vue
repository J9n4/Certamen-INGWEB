<script setup>
import { ref } from 'vue'
import Inicio from './components/inicio.vue'
import Productos from './components/productos.vue'
import Productores from './components/productores.vue'
import Contactos from './components/contactos.vue'

const vista = ref('inicio')

const menu = [
  { label: 'Inicio', value: 'inicio' },
  { label: 'Productos', value: 'productos' },
  { label: 'Productores', value: 'productores' },
  { label: 'Contactos', value: 'contactos' }
]

const cambiarVista = (valor) => {
  vista.value = valor
}
</script>

<template>
  <header>
    <div class="logo">Mercado Ñuble Digital</div>

    <nav aria-label="Navegación principal">
      <a
        v-for="item in menu"
        :key="item.value"
        href="#"
        :class="{ active: vista === item.value }"
        @click.prevent="cambiarVista(item.value)"
      >
        {{ item.label }}
      </a>
    </nav>
  </header>

  <main>
    <Inicio v-if="vista === 'inicio'" @seleccionar="cambiarVista" />
    <Productos v-else-if="vista === 'productos'" />
    <Productores v-else-if="vista === 'productores'" />
    <Contactos v-else-if="vista === 'contactos'" />
  </main>
</template>
