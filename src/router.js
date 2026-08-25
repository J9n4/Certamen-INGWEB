import { createRouter, createWebHistory } from 'vue-router'
import InicioView from './views/InicioView.vue'
import ProductosView from './views/ProductosView.vue'
import ProductoresView from './views/ProductoresView.vue'
import ContactosView from './views/ContactosView.vue'

const routes = [
  { path: '/', name: 'inicio', component: InicioView },
  { path: '/productos', name: 'productos', component: ProductosView },
  { path: '/productores', name: 'productores', component: ProductoresView },
  { path: '/contactos', name: 'contactos', component: ContactosView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
