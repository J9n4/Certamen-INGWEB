<script setup>
const datos = [
  { titulo: 'Correo', valor: 'contacto@mercadonuble.cl' },
  { titulo: 'Teléfono', valor: '+56 9 1234 5678' },
  { titulo: 'Dirección', valor: 'Ñuble, Chile' }
]
</script>

<template>
  <section class="fruit-grid">
    <article v-for="item in datos" :key="item.titulo" class="card">
      <h3>{{ item.titulo }}</h3>
      <p>{{ item.valor }}</p>
    </article>
  </section>
</template>
