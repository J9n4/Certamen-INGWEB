# Mercado Ñuble Digital

## Parte B – Componentes y Props

Para esta entrega se implementó un catálogo de productos reutilizable para Mercado Ñuble Digital.

### Componente reutilizable
Se creó el componente `ProductoCard.vue`, el cual representa una tarjeta de producto con datos comunes como nombre, categoría, productor, comuna y valor referencial.

### Datos enviados mediante props
La información de cada producto se guarda en un arreglo dentro del componente padre `productos.vue` y luego se envía al componente hijo a través de la prop `producto`.

Ejemplo del flujo:
- En `src/components/productos.vue` se define el arreglo `productos`.
- Cada objeto contiene: `nombre`, `categoria`, `productor`, `comuna` y `precio`.
- Luego se recorre con `v-for` y se pasa cada producto al componente hijo:
  `:producto="producto"`.
- En `src/components/ProductoCard.vue` se recibe mediante `defineProps()` y se muestra en la tarjeta.

Esto permite reutilizar el mismo bloque visual para todos los productos sin crear manualmente un HTML diferente para cada uno.

### Catálogo implementado
El catálogo incluye 6 productos y cubre al menos 3 comunas distintas de Ñuble: Chillán, Bulnes y San Carlos (además de Yungay en una de las ofertas).


## Parte C - Listas y Condicionales

Se creo la Condicional la cual se usa en los productos y hace la funcion la cual muestra o no si los tipos de frutas adherentes estan disponibles o no en el caso.

## Parte D -Comunicacion mediente Emit

## Parte E -Formulario y validacion

## Parte F -Diseño y Presentacion
