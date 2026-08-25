<script setup>
import { computed, ref } from 'vue'
import ProductoCard from './ProductoCard.vue'

const productos = [
  { nombre: 'Lechuga', categoria: 'Verduras', productor: 'Campo de Chillán', comuna: 'Chillán', precio: '$1.500', disponible: true },
  { nombre: 'Tomate', categoria: 'Verduras', productor: 'Huerta Los Álamos', comuna: 'Bulnes', precio: '$2.000', disponible: false },
  { nombre: 'Zanahoria', categoria: 'Raíces', productor: 'Agrícola San Carlos', comuna: 'San Carlos', precio: '$1.200', disponible: true },
  { nombre: 'Pimiento', categoria: 'Verduras', productor: 'Finca La Esperanza', comuna: 'Chillán', precio: '$1.800', disponible: true },
  { nombre: 'Cebolla', categoria: 'Verduras', productor: 'Campos de Yungay', comuna: 'Yungay', precio: '$1.000', disponible: false },
  { nombre: 'Ajo', categoria: 'Aromáticas', productor: 'Productores de Bulnes', comuna: 'Bulnes', precio: '$2.500', disponible: true }
]

const mostrarSoloDisponibles = ref(true)

const productosFiltrados = computed(() => {
  if (mostrarSoloDisponibles.value) {
    return productos.filter((producto) => producto.disponible)
  }

  return productos
})
</script>

<template>
  <section class="catalogo">
    <div class="catalogo-header">
      <div>
        <p class="eyebrow">Catálogo</p>
        <h2>Productos de Mercado Ñuble</h2>
      </div>

      <label class="filtro">
        <input v-model="mostrarSoloDisponibles" type="checkbox" />
        Mostrar solo disponibles
      </label>
    </div>

    <div v-if="productosFiltrados.length" class="fruit-grid">
      <ProductoCard v-for="producto in productosFiltrados" :key="producto.nombre" :producto="producto" />
    </div>

    <div v-else class="mensaje-vacio">
      No hay productos disponibles con los filtros actuales. Prueba habilitando la vista completa.
    </div>
  </section>
</template>

#Se creo un filtro el cual muestra la disponibilidad de los productos, si el usuario desea ver solo los productos disponibles o todos los productos.