<script setup>
const productores = [
  { nombre: 'Agricultura Ñuble', descripcion: 'Productores locales comprometidos con la calidad y la sostenibilidad.' },
  { nombre: 'Bodega Natural', descripcion: 'Especialistas en productos artesanales y de temporada.' },
  { nombre: 'Hogar Creativo', descripcion: 'Ideales para quienes buscan soluciones prácticas y modernas.' }
]
</script>

<template>
  <section>
    <div class="fruits-container">
      <article v-for="productor in productores" :key="productor.nombre" class="card">
        <img src="https://images.unsplash.com/photo-1464226184884-fa52ac9c1c4a?auto=format&fit=crop&w=900&q=80" alt="Productor" />
        <h3>{{ productor.nombre }}</h3>
        <p>{{ productor.descripcion }}</p>
      </article>
    </div>
  </section>
</template>
#se creo un componente aparte para poder dividir las los props y asi poder hacerlo mas sencillo de leer.