<script setup>
const props = defineProps({
  producto: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['interes'])
</script>

<template>
  <article class="fruit-card card">
    <img
      :src="props.producto.imagen"
      :alt="props.producto.nombre"
    />
    <div class="contenido">
      <span class="categoria">{{ props.producto.categoria }}</span>
      <h3>{{ props.producto.nombre }}</h3>
      <p><strong>Productor:</strong> {{ props.producto.productor }}</p>
      <p><strong>Comuna:</strong> {{ props.producto.comuna }}</p>
      <p><strong>Valor:</strong> {{ props.producto.precio }}</p>

      <button class="btn-producto" type="button" @click="emit('interes', props.producto.nombre)">
        {{ props.producto.disponible ? 'Me interesa' : 'Solicitar información' }}
      </button>
    </div>
  </article>
</template>
