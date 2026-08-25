<script setup>
const emit = defineEmits(['seleccionar'])
</script>

<template>
  <section class="hero">
    <div>
      <p class="eyebrow">Bienvenidos a Mercado Ñuble Digital</p>
      <h1>Tienda Online</h1>
      <p>
        Descubre una experiencia de compra moderna, segura y cercana, pensada para
        conectar a productores y consumidores con productos de calidad, diseño y
        confianza.
      </p>

      <div class="acciones">
        <button class="btn" type="button" @click="emit('seleccionar', 'productos')">
          Ver productos
        </button>
        <button class="btn" type="button" @click="emit('seleccionar', 'contactos')">
          Contáctanos
        </button>
      </div>

      <ul class="beneficios">
        <li>Calidad garantizada</li>
        <li>Atención personalizada</li>
        <li>Entrega confiable</li>
      </ul>
    </div>

    <div class="card" aria-label="Presentación de productos">
      <h3>Elegancia y funcionalidad</h3>
      <p>Productos seleccionados para acompañar tu día a día con estilo y valor.</p>
      <strong>+1.200 clientes y Satisfechos</strong>
    </div>
  </section>
</template>
