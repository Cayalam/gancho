# Requerimientos · Tienda de bolsos

Estado de los RF · `[x]` implementado y verificado · `[ ]` pendiente o en curso · `~~tachado~~` descartado.

## Primera versión

Una página pública en español con el catálogo de bolsos y una sección con los datos de contacto de Gancho. La tienda permite preparar pedidos con un carrito local y enviarlos por WhatsApp. La disponibilidad, el envío y el pago se acuerdan con Gancho por WhatsApp.

## Implementados

- [x] **RF-1 · Consultar el catálogo de bolsos**
  - ~~**CA1.** Al abrir la página principal, se ven al menos tres tarjetas de bolsos de ejemplo. Cada tarjeta muestra una foto que carga correctamente, un nombre y un precio con moneda visible. Cada foto tiene texto alternativo que describe el bolso.~~
  - ~~**CA2.** Un aviso visible junto al catálogo identifica los productos, las fotos y los precios como datos de ejemplo.~~
  - **CA3.** La página muestra Anturio, Cayena, Clavel, Heliconia y Orquídea, cada uno con foto principal que carga, texto alternativo descriptivo y precio unitario en COP.
  - **CA4.** Cada tarjeta presenta una sola vez el total disponible para su modelo.

- [x] **RF-2 · Consultar la página desde celular y escritorio**
  - **CA1.** A 320 y 390 píxeles CSS de ancho, las tarjetas se apilan en una columna y se puede leer el catálogo y el contacto sin desplazamiento horizontal ni texto cortado.
  - **CA2.** A 1280 píxeles CSS de ancho, el catálogo muestra varias columnas. Las fotos, los nombres y los precios se ven completos y la sección de contacto sigue accesible en la misma página.

- [x] **RF-3 · Consultar la sección de contacto**
  - **CA1.** La página incluye una sección titulada «Contacto». Un enlace «Contacto» al inicio de la página lleva a esa sección y se puede activar con el teclado.
  - ~~**CA2.** La sección muestra `contacto@example.com` como texto y lo identifica visiblemente como correo de ejemplo.~~
  - **CA3.** La sección muestra «@gancho_bga», «ganchobga@gmail.com» y «Gancho en Facebook» con los destinos `https://www.instagram.com/gancho_bga/`, `mailto:ganchobga@gmail.com` y `https://www.facebook.com/profile.php?id=61574765424332&locale=es_LA`, respectivamente. También muestra «Bucaramanga, Santander, Colombia». Se retiran el correo de ejemplo y su aviso.
  - **CA4.** Los tres enlaces reciben foco visible con Tab y se activan con Enter. El texto de contacto se lee completo a 320, 390 y 1280 píxeles CSS, sin desplazamiento horizontal.

- [x] **RF-4 · Filtrar por modelo**
  - ~~**CA1.** Al seleccionar un color se muestran los modelos que lo tienen registrado. «Todos» restaura las cinco tarjetas.~~
  - **CA2.** El filtro conserva el precio y el total disponible de cada modelo visible.
  - **CA3.** «Todos» aparece seleccionado al abrir el catálogo. Al seleccionar un modelo, solo se muestra su tarjeta. Volver a «Todos» restaura las cinco tarjetas.

- [x] **RF-5 · Consultar la ficha y sus variantes**
  - **CA1.** Al activar una tarjeta se abre una ficha con foto grande, nombre, precio, total por modelo y muestras de color.
  - **CA2.** Con toque o teclado, cada muestra actualiza la foto y el nombre del color y resalta la selección.
  - **CA3.** Cada variante con foto se puede previsualizar. Se indica «Disponibilidad por confirmar» mientras falte confirmar el stock del color y «Disponible» si el stock está confirmado.

- [x] **RF-6 · Explorar bolsos destacados**
  - **CA1.** Entre el encabezado y el catálogo aparece un banner amplio con las fotos principales del catálogo para Anturio, Cayena y Heliconia. Cada diapositiva muestra el nombre del modelo y un botón «Ver bolso». El diseño usa los colores, la tipografía y el estilo de Gancho.
  - ~~**CA2.** El carrusel empieza en Anturio y avanza manualmente. Las flechas laterales permiten ir a la diapositiva anterior y siguiente. Tres indicadores permiten elegir una diapositiva y distinguir la activa. Todos los controles funcionan con toque y teclado y muestran el foco al navegar con teclado.~~
  - **CA2.** El carrusel empieza en Anturio y avanza cada cinco segundos. Las flechas y los tres indicadores permiten elegir una diapositiva manualmente y distinguir la activa. El botón «Pausar» / «Reanudar» controla el avance automático. La rotación se suspende con el puntero sobre el carrusel, al navegar con teclado dentro del carrusel o mientras una ficha está abierta. Con movimiento reducido, empieza en pausa. Todos los controles funcionan con toque y teclado y muestran el foco al navegar con teclado.
  - **CA3.** Cada botón «Ver bolso» abre la ficha del modelo mostrado con su paleta de colores, incluso si el catálogo está filtrado por otro modelo.
  - **CA4.** A 320, 390 y 1280 píxeles CSS cargan las tres imágenes y funcionan ambos tipos de controles y los tres botones «Ver bolso». A 320 y 390 píxeles se ve completo cada bolso, sin desplazamiento horizontal. En los tres anchos, el filtro sigue mostrando el modelo seleccionado y las muestras de color siguen cambiando la foto de su ficha.

## Carrito y pedidos por WhatsApp

- [x] **RF-7 · Agregar bolsos al carrito**
  - **CA1.** Cada ficha del catálogo de Gancho permite elegir un color y agrega una unidad del modelo y color seleccionados al pulsar «Agregar al carrito». Si la combinación ya existe, aumenta su cantidad. Dos colores del mismo modelo aparecen en líneas independientes.
  - **CA2.** Cuando la disponibilidad de un color está por confirmar, la ficha y la línea del carrito indican que el dueño confirmará el stock por WhatsApp.

- [x] **RF-8 · Revisar y editar el carrito**
  - **CA1.** Un acceso visible lleva al carrito. Cada línea muestra modelo, color, cantidad, precio unitario y subtotal. Cambiar cantidades o retirar productos actualiza el total de productos en COP.
  - **CA2.** Al agregar o aumentar cantidades de un modelo con stock confirmado solo a nivel de modelo, la suma de las cantidades de todos sus colores respeta ese límite. Si una operación lo supera, se informa del límite y se conserva la cantidad anterior.
  - **CA3.** Al recargar, se conservan las líneas y cantidades y los productos retirados siguen fuera del carrito.

- [x] **RF-9 · Preparar un pedido por WhatsApp**
  - **CA1.** Con productos en el carrito y un número configurado, «Pedir por WhatsApp» abre `https://wa.me/NUMERO_WHATSAPP` con un mensaje que enumera modelos, colores y cantidades, y muestra el total de productos en COP.
  - **CA2.** El cliente revisa y envía el mensaje desde WhatsApp. La página explica que el dueño confirmará allí la disponibilidad, el envío y la forma de pago.
  - **CA3.** El número se configura en un solo lugar, documentado, en formato internacional con solo dígitos. Si falta el número o el carrito está vacío, el botón permanece deshabilitado.

**Verificación del carrito.** Repetir el flujo a 320, 390 y 1280 píxeles CSS. Agregar dos colores del mismo modelo, volver a agregar uno de ellos, editar cantidades, intentar superar el stock compartido de un modelo, retirar una línea y recargar. Revisar subtotales, total, avisos de disponibilidad y persistencia. Interceptar la apertura de WhatsApp para inspeccionar el número y el mensaje sin enviar el pedido. Verificar que el botón esté deshabilitado con el carrito vacío y también con productos si falta el número.

**Resultado.** Chrome verificó el flujo completo con toque emulado a 320 y 390 píxeles CSS y con ratón a 1280. La URL capturada contenía los dos colores de Clavel, sus cantidades y el total de $174.000 COP. Con el número vacío en la prueba, el botón quedó deshabilitado aunque hubiera productos en el carrito.

**Configuración.** Editar `numeroWhatsApp` en `static/js/catalogo.js` con el número internacional, en dígitos. Dejarlo vacío para deshabilitar los pedidos.

## Estructura de la V1

La página usa HTML semántico, CSS adaptable y fotos locales. Los datos del catálogo están en el HTML.

```text
static/
  index.html
  css/
    estilos.css
  js/
    catalogo.js
  img/
    bolsos/
```

## Plan de verificación

1. Ejecutar el servidor local indicado en [AGENTS.md](../AGENTS.md#verificación) y abrir la página principal. Confirmar que las fotos cargan y que las cinco tarjetas cumplen RF-1. Revisar el texto alternativo en el inspector.
2. Usar el modo adaptable del navegador a 320, 390 y 1280 píxeles CSS. Recorrer la página completa y comprobar la distribución, la legibilidad y el acceso al contacto según RF-2.
3. Usar Tab hasta el enlace «Contacto» y pulsar Enter. Confirmar que lleva a la sección. A los tres anchos de RF-2, comprobar los textos y destinos de RF-3, la retirada del correo de ejemplo y su aviso, la legibilidad y el foco visible. Activar los tres enlaces con Enter.
4. Ejecutar el flujo de RF-7 a RF-9 en los tres anchos indicados.
5. Seleccionar cada modelo y comprobar que solo se muestra su tarjeta. Volver a «Todos» y confirmar que se muestran cinco tarjetas.
6. En móvil y escritorio, abrir las fichas y comprobar sus datos. Con toque y teclado, seleccionar muestras y verificar que cambian la foto, el nombre, el indicador activo y el estado de disponibilidad.
7. A 320, 390 y 1280 píxeles CSS, comprobar la carga de las tres fotos de destacados, la selección con flechas e indicadores y el foco al navegar con Tab. Filtrar por Clavel y abrir cada ficha desde «Ver bolso». Confirmar que abre el modelo correcto, que sus muestras cambian la foto y que Clavel sigue seleccionado al cerrar.
8. En esos mismos anchos, comprobar que la rotación comienza en Anturio, cambia cada cinco segundos y vuelve a Anturio después de Heliconia. Probar «Pausar» y «Reanudar», las pausas por puntero, foco de teclado y ficha abierta, y el arranque en pausa con movimiento reducido.

**Resultado de la V1.** Chrome en modo sin interfaz, vía servidor HTTP local, verificó los tres RF a 320, 390 y 1280 píxeles CSS. En cada ancho cargaron las tres fotos, sin errores HTTP ni desplazamiento horizontal. El catálogo mostró una columna a 320 y 390 píxeles y tres a 1280. Tab enfocó el enlace «Contacto» y Enter navegó a la sección. Se verificaron los textos de ejemplo y la ausencia de controles de compra.

**Actualización del catálogo.** Se comprobó la carga de las cinco fotos, los precios unitarios, los totales por modelo, los siete colores y la restauración de las cinco tarjetas con «Todos». En Chrome, el catálogo conservó una columna en la vista móvil y tres en escritorio.

**Filtro por modelo y fichas.** En Chrome a 390 y 1280 píxeles CSS se verificaron las cinco opciones de modelo y «Todos». Se abrió la ficha de Heliconia y se seleccionó Blanco con toque y teclado. Se comprobaron la foto blanca, la muestra activa, el precio, el total por modelo y el mensaje de disponibilidad. También se verificó la carga de las veinte fotos de variantes.

**Carrusel de destacados.** En Chrome a 320, 390 y 1280 píxeles CSS se comprobó el arranque en Anturio, la carga de las tres fotos, la navegación con flechas e indicadores, el foco visible y la apertura de las tres fichas mientras Clavel seguía filtrado. Se probaron los cinco filtros, la restauración con «Todos» y el cambio de foto con las muestras de las tres fichas destacadas.

**Rotación automática.** En los tres anchos, Chrome verificó el ciclo de cinco segundos, las pausas, la reanudación y el arranque en pausa con movimiento reducido. Se repitieron las pruebas de navegación manual, carga de fotos, filtro y fichas.
