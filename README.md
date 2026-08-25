# Mercado Ñuble Digital

## Estudiante

Jonathan Huaylla

## Descripción

Mercado Ñuble Digital es una aplicación web desarrollada para conectar a consumidores y productores de la zoña de la region del ñuble la cual proposito tiene vender productos tales como frutas y verduras.
## Parte A - Estructura y navegación

Se construyó una aplicación de una sola página utilizando Vue y Vue Router. El proyecto está organizado de la siguiente manera:

- `src/views/`: contiene las vistas principales de la aplicación: inicio, productos, productores y contactos.
- `src/components/`: contiene componentes reutilizables como `Navbar.vue`, `Footer.vue` y `ProductoCard.vue`.
- `src/router.js`: define las rutas de navegación de la aplicación.
- `src/App.vue`: organiza el layout general con el navbar, el contenido de cada vista y el footer.

Se utilizo el router.js para una mejor comprension de las rutas ademas de organizacion para una mejor vista.

La navegación permite acceder a las siguientes rutas:
- `/productos`: catálogo de productos.
- `/productores`: información de los productores.
- `/contactos`: formulario de contacto.

## Parte B - Componentes y Props

Se creó el componente reutilizable `ProductoCard.vue` para mostrar la información de cada producto. Este componente recibe los datos mediante la prop `producto`, definida con `defineProps()`.

La información se guarda en un arreglo dentro de `productos.vue`. Cada objeto contiene el nombre, categoría, productor, comuna, precio, disponibilidad e imagen del producto. Luego, el arreglo se recorre y cada elemento se envía al componente mediante `:producto="producto"`.

Esto permite la reutilizacion y que no haya variables externas si no, cada producto este hecho de igual manera que el otro.

## Parte C - Listas y condicionales

Se utilizaron directivas de Vue para trabajar con listas y condiciones:

- `v-for` muestra dinámicamente los productos, productores y datos de contacto.
- `v-if` y `v-else` muestran mensajes según el estado del catálogo y del formulario.
- Esto hace que haya una lista donde se pueded ver el estado del producto donde puede darle a me interesa si esta disponible y si no darle a ver mas informacion la cual ayudara a llevar al formulario de contacto.

## Parte D - Comunicación mediante Emit

El componente `ProductoCard.vue` utiliza `defineEmits()` para emitir el evento `interes` cuando el usuario presiona el botón de la tarjeta.

El componente padre `productos.vue` escucha el evento con `@interes` y ejecuta la función `manejarInteres`. Esta función guarda el nombre del producto seleccionado y muestra un mensaje informativo en la vista.

## Parte E - Formulario y validación

La vista de contactos incluye un formulario desarrollado con Vue. Los campos utilizan `v-model` para enlazar los datos ingresados con el objeto reactivo `formulario`.

Antes de enviar la consulta se validan los siguientes datos:

- Nombre 
- Correo Electronico
- Teléfono 
- Comuna 
- Mensaje 

Si existen errores, se muestran mediante una lista en pantalla. Si la validación es correcta, se muestra un mensaje de confirmación con los datos que fueron enviados al formulario.

## Parte F - Diseño y presentación

Se creó una interfaz visual clara y responsiva para presentar el catálogo y sus distintas secciones. Se utilizaron estilos tales como CSS para una mejor visualizacion

Las imágenes de las tarjetas están relacionadas con cada producto, y cada imagen incluye un texto alternativo basado en su nombre para mejorar la accesibilidad.

## Tecnologías utilizadas

- Vue 3.
- Vue Router.
- JavaScript.
- HTML.
- CSS.
- Vite.
## Ejecución

1. Instalar las dependencias del proyecto:

  ```bash
  npm install
  ```
2. Iniciar el servidor de desarrollo:

  ```bash
  npm run dev
  ```

3. Abrir en el navegador la dirección mostrada por Vite, normalmente `http://localhost:5173`.

Para generar una compilación de producción se puede ejecutar:

```bash
npm run build
```

## Reflexión final

Como reflexion final lo que mas me costo en el trabajo fue el tener que construir los productos pero mas que nada la construccion de lo que se refiere a las listas de si estar disponible o no ya que era algo tedioso mas que nada pero se pudo pasar gracias a los filtros como tal y seguir con el trabajo de la aplicacion web.
