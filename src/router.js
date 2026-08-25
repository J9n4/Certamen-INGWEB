import { createRouter, createWebHistory } from 'vue-router'
import Inicio from './components/inicio.vue'
import Productos from './components/productos.vue'
import Productores from './components/productores.vue'
import Contactos from './components/contactos.vue'

const routes = [
  { path: '/', name: 'inicio', component: Inicio },
  { path: '/productos', name: 'productos', component: Productos },
  { path: '/productores', name: 'productores', component: Productores },
  { path: '/contactos', name: 'contactos', component: Contactos }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
