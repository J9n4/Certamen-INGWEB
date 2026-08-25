<script setup>
const productores = [
  {
    nombre: 'Agricultura Ñuble',
    descripcion: 'Productores locales comprometidos con la calidad y la sostenibilidad.',
    imagen: 'https://concepto.de/wp-content/uploads/2014/09/agricultura-e1551193452226.jpg'
  },
  {
    nombre: 'Bodega Natural',
    descripcion: 'Especialistas en productos artesanales y de temporada.',
    imagen: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80'
  },
  {
    nombre: 'Hogar Creativo',
    descripcion: 'Ideales para quienes buscan soluciones prácticas y modernas.',
    imagen: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80'
  }
]
</script>

<template>
  <section>
    <div class="fruits-container">
      <article v-for="productor in productores" :key="productor.nombre" class="card">
        <img :src="productor.imagen" :alt="`Imagen de ${productor.nombre}`" />
        <h3>{{ productor.nombre }}</h3>
        <p>{{ productor.descripcion }}</p>
      </article>
    </div>
  </section>
</template>
#se creo un componente aparte para poder dividir las los props y asi poder hacerlo mas sencillo de leer.