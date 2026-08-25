<script setup>
import { ref } from 'vue'

const datos = [
  { titulo: 'Correo', valor: 'contacto@mercadonuble.cl' },
  { titulo: 'Teléfono', valor: '+56 9 1234 5678' },
  { titulo: 'Dirección', valor: 'Ñuble, Chile' }
]

const formulario = ref({
  nombre: '',
  email: '',
  telefono: '',
  comuna: '',
  mensaje: ''
})

const errores = ref([])
const enviado = ref(false)

const validarFormulario = () => {
  errores.value = []

  if (!formulario.value.nombre.trim()) {
    errores.value.push('El nombre es obligatorio.')
  }

  if (!formulario.value.email.trim()) {
    errores.value.push('El correo electrónico es obligatorio.')
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formulario.value.email)) {
    errores.value.push('El correo electrónico no es válido.')
  }

  if (!formulario.value.telefono.trim()) {
    errores.value.push('El teléfono es obligatorio.')
  }

  if (!formulario.value.comuna.trim()) {
    errores.value.push('La comuna es obligatoria.')
  }

  if (!formulario.value.mensaje.trim()) {
    errores.value.push('El mensaje es obligatorio.')
  }

  return errores.value.length === 0
}

const enviarFormulario = () => {
  enviado.value = false

  if (!validarFormulario()) {
    return
  }

  enviado.value = true
  errores.value = []
}
</script>

<template>
  <section class="contacto">
    <div class="contacto-info">
      <p class="eyebrow">Contacto</p>
      <h2>Estamos para ayudarte</h2>

      <div class="lista-contacto">
        <article v-for="item in datos" :key="item.titulo" class="card">
          <h3>{{ item.titulo }}</h3>
          <p>{{ item.valor }}</p>
        </article>
      </div>
    </div>

    <form class="formulario card" @submit.prevent="enviarFormulario">
      <div class="campo">
        <label for="nombre">Nombre</label>
        <input id="nombre" v-model="formulario.nombre" type="text" placeholder="Tu nombre" />
      </div>

      <div class="campo">
        <label for="email">Correo electrónico</label>
        <input id="email" v-model="formulario.email" type="email" placeholder="nombre@correo.com" />
      </div>

      <div class="campo">
        <label for="telefono">Teléfono</label>
        <input id="telefono" v-model="formulario.telefono" type="tel" placeholder="+56 9 1234 5678" />
      </div>

      <div class="campo">
        <label for="comuna">Comuna</label>
        <input id="comuna" v-model="formulario.comuna" type="text" placeholder="Tu comuna" />
      </div>

      <div class="campo">
        <label for="mensaje">Mensaje</label>
        <textarea id="mensaje" v-model="formulario.mensaje" placeholder="Escribe tu consulta..."></textarea>
      </div>

      <div v-if="errores.length" class="mensaje-error">
        <ul>
          <li v-for="error in errores" :key="error">{{ error }}</li>
        </ul>
      </div>

      <button class="btn" type="submit">Enviar consulta</button>

      <div v-if="enviado" class="mensaje-exito">
        <h3>Consulta enviada correctamente</h3>
        <p><strong>Nombre:</strong> {{ formulario.nombre }}</p>
        <p><strong>Correo:</strong> {{ formulario.email }}</p>
        <p><strong>Teléfono:</strong> {{ formulario.telefono }}</p>
        <p><strong>Comuna:</strong> {{ formulario.comuna }}</p>
        <p><strong>Mensaje:</strong> {{ formulario.mensaje }}</p>
      </div>
    </form>
  </section>
</template>
