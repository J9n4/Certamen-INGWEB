<script setup>
import ProductoCard from './ProductoCard.vue'

const productos = [
  { nombre: 'Lechuga', categoria: 'Verduras', productor: 'Campo de Chillán', comuna: 'Chillán', precio: '$1.500' },
  { nombre: 'Tomate', categoria: 'Verduras', productor: 'Huerta Los Álamos', comuna: 'Bulnes', precio: '$2.000' },
  { nombre: 'Zanahoria', categoria: 'Raíces', productor: 'Agrícola San Carlos', comuna: 'San Carlos', precio: '$1.200' },
  { nombre: 'Pimiento', categoria: 'Verduras', productor: 'Finca La Esperanza', comuna: 'Chillán', precio: '$1.800' },
  { nombre: 'Cebolla', categoria: 'Verduras', productor: 'Campos de Yungay', comuna: 'Yungay', precio: '$1.000' },
  { nombre: 'Ajo', categoria: 'Aromáticas', productor: 'Productores de Bulnes', comuna: 'Bulnes', precio: '$2.500' }
]
</script>

<template>
  <section>
    <div class="fruit-grid">
      <ProductoCard v-for="producto in productos" :key="producto.nombre" :producto="producto" />
    </div>
  </section>
</template>
