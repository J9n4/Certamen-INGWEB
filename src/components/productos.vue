<script setup>
import { computed, ref } from 'vue'
import ProductoCard from './ProductoCard.vue'

const productos = [
  { nombre: 'Lechuga', categoria: 'Verduras', productor: 'Campo de Chillán', comuna: 'Chillán', precio: '$1.500', disponible: true, imagen: 'https://images.unsplash.com/photo-1622205313162-be1d5712a43f?auto=format&fit=crop&w=900&q=80' },
  { nombre: 'Tomate', categoria: 'Verduras', productor: 'Huerta Los Álamos', comuna: 'Bulnes', precio: '$2.000', disponible: false, imagen: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=80' },
  { nombre: 'Zanahoria', categoria: 'Raíces', productor: 'Agrícola San Carlos', comuna: 'San Carlos', precio: '$1.200', disponible: true, imagen: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=900&q=80' },
  { nombre: 'Pimiento', categoria: 'Verduras', productor: 'Finca La Esperanza', comuna: 'Chillán', precio: '$1.800', disponible: true, imagen: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80' },
  { nombre: 'Cebolla', categoria: 'Verduras', productor: 'Campos de Yungay', comuna: 'Yungay', precio: '$1.000', disponible: false, imagen: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=80' },
  { nombre: 'Ajo', categoria: 'Aromáticas', productor: 'Productores de Bulnes', comuna: 'Bulnes', precio: '$2.500', disponible: true, imagen: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&w=900&q=80' }
]

const mostrarSoloDisponibles = ref(true)
const productoSeleccionado = ref('')

const productosFiltrados = computed(() => {
  if (mostrarSoloDisponibles.value) {
    return productos.filter((producto) => producto.disponible)
  }

  return productos
})

const manejarInteres = (nombreProducto) => {
  productoSeleccionado.value = nombreProducto
}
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

    <div v-if="productoSeleccionado" class="mensaje-seleccion">
      Has manifestado interés por: <strong>{{ productoSeleccionado }}</strong>
    </div>

    <div v-if="productosFiltrados.length" class="fruit-grid">
      <ProductoCard
        v-for="producto in productosFiltrados"
        :key="producto.nombre"
        :producto="producto"
        @interes="manejarInteres"
      />
    </div>

    <div v-else class="mensaje-vacio">
      No hay productos disponibles con los filtros actuales. Prueba habilitando la vista completa.
    </div>
  </section>
</template>
